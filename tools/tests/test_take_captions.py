"""take.py caption tests: script words on recognised timings. No media tools, models or network needed."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[2] / 'studio' / 'tools'))
from take import kept_script, script_captions


def heard(text, start=0):
    return [[w, start + i * .4, start + i * .4 + .3] for i, w in enumerate(text.split())]


class ScriptCaptions(unittest.TestCase):
    def test_script_words_replace_misheard_ones(self):
        script = "<calm> Claude rereads the whole chat. Anthropic says about fifteen times."
        words, report = script_captions(script, heard('Clawed reads the whole chat. andthropic says about 15 times.'))
        self.assertEqual([w[0] for w in words], ['Claude', 'rereads', 'the', 'whole', 'chat.', 'Anthropic', 'says', 'about', 'fifteen', 'times.'])
        self.assertGreaterEqual(report['matched_character_fraction'], .75)
        self.assertEqual(report['script_words'], 10)

    def test_times_stay_in_order_and_inside_the_take(self):
        rec = heard("I run my whole week on Clawed's $20 plan. The popular workflow would burn it in one afternoon.")
        words, _ = script_captions("I run my whole week on Claude's twenty dollar plan. The popular workflow would burn it in one afternoon.", rec)
        self.assertEqual([w[0] for w in words][:10], ['I', 'run', 'my', 'whole', 'week', 'on', "Claude's", 'twenty', 'dollar', 'plan.'])
        for a, b in zip(words, words[1:]):
            self.assertLessEqual(a[1], a[2])
            self.assertLessEqual(a[2], b[1])
        self.assertGreaterEqual(words[0][1], 0)
        self.assertLessEqual(words[-1][2], rec[-1][2])
        self.assertAlmostEqual(words[0][1], rec[0][1])

    def test_wrong_script_is_a_plain_error(self):
        with self.assertRaises(ValueError) as caught:
            script_captions('Bananas grow quickly in warm wet places near rivers.', heard('Claude rereads the whole chat on every message.'))
        self.assertIn('matches only', str(caught.exception))
        self.assertNotIn('gnani', str(caught.exception))


class KeptScript(unittest.TestCase):
    def project(self, script=None, picks=None):
        d = Path(tempfile.mkdtemp())
        (d / 'vo_raw').mkdir()
        if script is not None:
            (d / 'script.txt').write_text(script, encoding='utf-8')
        if picks is not None:
            (d / 'vo_raw' / 'assembly.json').write_text(json.dumps({'picks': [{'text': t} for t in picks]}), encoding='utf-8')
        return d

    def test_no_script(self):
        self.assertIsNone(kept_script(self.project()))

    def test_only_kept_lines_in_take_order(self):
        d = self.project('<warm> One line here.\n\nTwo is <fast> next. Three ends it.', ['One line here.', 'Three ends it.'])
        self.assertEqual(kept_script(d), 'One line here. Three ends it.')

    def test_whole_script_without_assembly(self):
        self.assertEqual(kept_script(self.project('Just this.')), 'Just this.')

    def test_free_assembly_keeps_recognised_words(self):
        self.assertIsNone(kept_script(self.project('One line here.', ['um so one line here'])))


if __name__ == '__main__':
    unittest.main()
