"""Matching tests. No media tools, models or network needed."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
from clips import norm, find_line, plan_from_script, to_spans, unique_slugs, plan_free


def words(text, start=0):
    return [[w, start + i * .4, start + i * .4 + .25] for i, w in enumerate(text.split())]


def clip(text, name='a.mp4'):
    return {'name': name, 'words': words(text), 'seconds': len(text.split()) * .4 + 1}


class Matching(unittest.TestCase):
    def test_norm(self):
        for raw, expected in [("Claude's", 'claudes'), ('$20', '20'), ('twenty', '20'),
                              ('fifteen', '15'), ('twenty-one', '21'), ('FORTY', '40'), ('!', '')]:
            with self.subTest(raw=raw):
                self.assertEqual(norm(raw), expected)

    def test_find_complete_after_flub(self):
        line = 'start with one clear job before writing the code'
        W = words('start with one clear sorry again ' + line)
        kept, loose = find_line([norm(w) for w in line.split()], W)
        good = [k for k in kept if k[0] >= .8]
        self.assertEqual(len(good), 1)
        self.assertEqual(good[0][1:], (6, 14))
        self.assertEqual(loose, 1)

    def test_unfinished_tail_rejected(self):
        picks, missing = plan_from_script(['Use a separate session for every clear job.'],
                                         [clip('Use a separate session for every')], .8)
        self.assertEqual(picks, [])
        self.assertEqual(len(missing), 1)

    def test_later_retake_wins(self):
        c = clip('separate work gets separate sessions filler separate work gets separate sessions')
        picks, missing = plan_from_script(['Separate work gets separate sessions.'], [c], .8)
        self.assertFalse(missing)
        self.assertEqual(picks[0]['i'], 6)
        self.assertEqual(picks[0]['takes'], 2)

    def test_script_order_over_filename_order(self):
        a, b = clip('This is the ending of the reel'), clip('Here is the opening of the reel', 'b.mov')
        picks, missing = plan_from_script(['Here is the opening of the reel.', 'This is the ending of the reel.'], [a, b], .8)
        self.assertFalse(missing)
        self.assertEqual([p['clip'] for p in picks], ['b.mov', 'a.mp4'])

    def test_numbers_and_currency(self):
        picks, missing = plan_from_script(["I run my whole week on Claude's twenty dollar plan.",
                                          'It uses fifteen times the tokens.'],
                                         [clip("I run my whole week on Claude's $20 plan It uses 15 times the tokens")], .8)
        self.assertFalse(missing)
        self.assertEqual(len(picks), 2)

    def test_short_line_requires_full_match(self):
        picks, missing = plan_from_script(['Try this now.'], [clip('Try this later')], .8)
        self.assertFalse(picks)
        self.assertEqual(len(missing), 1)

    def test_short_line_in_context(self):
        c = clip('Make one clear plan first Try this now filler Try this now')
        picks, missing = plan_from_script(['Make one clear plan first.', 'Try this now.'], [c], .8)
        self.assertFalse(missing)
        self.assertEqual(picks[1]['i'], 5)

    def test_missing_line(self):
        picks, missing = plan_from_script(['Nobody filmed this sentence anywhere.'], [clip('unrelated footage')], .8)
        self.assertEqual(picks, [])
        self.assertEqual(missing[0]['line'], 0)

    def test_merge_consecutive_lines(self):
        c = clip('Make one clear plan Then write the code')
        picks, missing = plan_from_script(['Make one clear plan.', 'Then write the code.'], [c], .8)
        spans = to_spans(picks, {c['name']: c})
        self.assertFalse(missing)
        self.assertEqual(len(spans), 1)
        self.assertEqual(spans[0]['lines'], [0, 1])
        self.assertGreaterEqual(spans[0]['a'], 0)
        self.assertLessEqual(spans[0]['b'], c['seconds'])

    def test_do_not_merge_over_chatter(self):
        c = clip('Make one clear plan sorry again Then write the code')
        picks, _ = plan_from_script(['Make one clear plan.', 'Then write the code.'], [c], .8)
        self.assertEqual(len(to_spans(picks, {c['name']: c})), 2)

    def test_different_clips_do_not_merge(self):
        a, b = clip('Make one clear plan'), clip('Then write the code', 'b.mov')
        picks, _ = plan_from_script(['Make one clear plan.', 'Then write the code.'], [a, b], .8)
        self.assertEqual(len(to_spans(picks, {a['name']: a, b['name']: b})), 2)

    def test_colliding_slugs(self):
        files = [Path(n) for n in ['A!.mp4', 'A?.mov', 'A-2.mp4', 'A.mp4']]
        names = unique_slugs(files)
        self.assertEqual(len(set(names.values())), 4)
        self.assertEqual(names['A-2.mp4'], 'a-2')
        self.assertEqual(names['A!.mp4'], 'a')

    def test_free_drops_restarted_phrase(self):
        c = clip('one clear job one clear job before the code')
        c['words'][3:] = [[w, s + 1, e + 1] for w, s, e in c['words'][3:]]
        picks, dropped = plan_free([c])
        self.assertEqual(len(dropped), 1)
        self.assertEqual(picks[0]['text'], 'one clear job before the code')


if __name__ == '__main__':
    unittest.main()
