"""Build a validated research brief from evidence and agent-authored ideas."""
from __future__ import annotations
from datetime import datetime, timezone
from pathlib import Path
from typing import Literal
from pydantic import BaseModel, Field, model_validator
from src.models import EnrichedOutlierItem, IdeationPayload
from src.utils import generate_run_id, load_json_state, save_json_state

class ResearchIdea(BaseModel):
    idea_id: str = Field(min_length=1, pattern=r"^[A-Za-z0-9_-]+$")
    title: str = Field(min_length=1)
    angle: str = Field(min_length=1)
    hook: str = Field(min_length=1)
    outline: list[str] = Field(min_length=1)
    source_urls: list[str] = Field(min_length=1)

class ResearchBrief(BaseModel):
    schema_version: Literal["1.0"] = "1.0"
    niche: str = Field(min_length=1)
    generated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    source_run_ids: list[str] = Field(min_length=1)
    outliers: list[EnrichedOutlierItem]
    warnings: list[str] = Field(default_factory=list)
    ideas: list[ResearchIdea] = Field(min_length=1)

    @model_validator(mode="after")
    def validate_sources(self):
        available = {outlier.video.url for outlier in self.outliers}
        ids = [idea.idea_id for idea in self.ideas]
        if len(ids) != len(set(ids)):
            raise ValueError("Idea IDs must be unique")
        for idea in self.ideas:
            if any(url not in available for url in idea.source_urls):
                raise ValueError(f"Idea {idea.idea_id} cites a URL not present in the evidence")
        return self

def build_brief(niche: str, payload_files: list[str], ideas_file: str) -> dict:
    if not payload_files:
        raise ValueError("At least one enriched payload is required")
    payloads = [IdeationPayload.model_validate(load_json_state(p)) for p in payload_files]
    if any(p.status == "error" for p in payloads):
        raise ValueError("Cannot build a brief from a failed payload")
    ideas_data = load_json_state(ideas_file)
    if not isinstance(ideas_data, list):
        raise ValueError("Ideas file must contain a JSON array")
    warnings = [f"Run {p.run_id} is partial; inspect enrichment notes." for p in payloads if p.status == "partial"]
    warnings.extend(f"Run {p.run_id}: {warning}" for p in payloads for warning in p.warnings)
    warnings.extend(f"{item.video.url}: {warning}" for p in payloads for item in p.enriched_outliers for warning in item.metrics.warnings)
    if any(item.hook_source == "unavailable" for p in payloads for item in p.enriched_outliers):
        warnings.append("Some spoken hooks are unavailable; inspect each item and do not treat metadata as transcript.")
    brief = ResearchBrief(niche=niche, source_run_ids=[p.run_id for p in payloads], outliers=[item for p in payloads for item in p.enriched_outliers], warnings=warnings, ideas=ideas_data)
    path = save_json_state(brief, f"{generate_run_id('brief')}.json")
    return {"status": "success", "brief_filepath": str(path), "ideas": [i.model_dump() for i in brief.ideas], "warnings": warnings}

def handoff(brief_file: str, idea_id: str, project_dir: str) -> dict:
    brief = ResearchBrief.model_validate(load_json_state(brief_file))
    idea = next((i for i in brief.ideas if i.idea_id == idea_id), None)
    if idea is None:
        raise ValueError(f"Idea not found: {idea_id}")
    project = Path(project_dir).resolve()
    if not project.is_dir():
        raise ValueError("The reel project directory must already exist")
    target = project / "research-handoff.json"
    if target.exists():
        raise FileExistsError(f"Handoff already exists: {target}")
    evidence = [x.model_dump(mode="json") for x in brief.outliers if x.video.url in idea.source_urls]
    import json
    data = {"schema_version": "1.0", "niche": brief.niche, "selected_idea": idea.model_dump(), "evidence": evidence, "warnings": brief.warnings, "source_brief": str(Path(brief_file).resolve())}
    with target.open("x", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
    return {"status": "success", "handoff_filepath": str(target), "idea_id": idea_id}
