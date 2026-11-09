"""Central configuration and path management for the Content Research & Outlier Detection Toolset."""

from __future__ import annotations

import logging
import os
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv

# Load environment variables from .env if present
BASE_DIR = Path(__file__).resolve().parent
load_dotenv(BASE_DIR / ".env")


class Settings:
    """Centralized settings loaded from environment variables with sensible defaults."""

    # Base and Workspace Directories
    BASE_DIR: Path = BASE_DIR
    WORKSPACE_DIR: Path = BASE_DIR / os.getenv("WORKSPACE_DIR", "workspace")
    DATA_DIR: Path = WORKSPACE_DIR / "data"
    SESSIONS_DIR: Path = WORKSPACE_DIR / "sessions"
    TEMP_AUDIO_DIR: Path = WORKSPACE_DIR / "temp_audio"

    # YouTube Settings
    YOUTUBE_API_KEY: Optional[str] = os.getenv("YOUTUBE_API_KEY") or None

    # Instagram Settings
    APIFY_TOKEN: Optional[str] = os.getenv("APIFY_TOKEN") or None
    BROWSER_FOR_COOKIES: str = os.getenv("BROWSER_FOR_COOKIES", "chrome").strip()
    COOKIES_FILE_PATH: Path = BASE_DIR / os.getenv(
        "COOKIES_FILE_PATH", "workspace/sessions/cookies.txt"
    )
    IG_BURNER_USERNAME: Optional[str] = os.getenv("IG_BURNER_USERNAME") or None
    IG_BURNER_PASSWORD: Optional[str] = os.getenv("IG_BURNER_PASSWORD") or None
    IG_MIN_SLEEP_SECONDS: float = float(os.getenv("IG_MIN_SLEEP_SECONDS", "5.0"))
    IG_MAX_SLEEP_SECONDS: float = float(os.getenv("IG_MAX_SLEEP_SECONDS", "15.0"))

    # Transcription Settings
    DEFAULT_TRANSCRIPTION_ENGINE: str = os.getenv(
        "DEFAULT_TRANSCRIPTION_ENGINE", "faster-whisper"
    ).strip()
    WHISPER_MODEL_SIZE: str = os.getenv("WHISPER_MODEL_SIZE", "base").strip()
    WHISPER_DEVICE: str = os.getenv("WHISPER_DEVICE", "cpu").strip()
    WHISPER_COMPUTE_TYPE: str = os.getenv("WHISPER_COMPUTE_TYPE", "int8").strip()
    GROQ_API_KEY: Optional[str] = os.getenv("GROQ_API_KEY") or None
    GROQ_WHISPER_MODEL: str = os.getenv(
        "GROQ_WHISPER_MODEL", "whisper-large-v3-turbo"
    ).strip()

    # Reddit Settings
    REDDIT_USER_AGENT: str = os.getenv(
        "REDDIT_USER_AGENT",
        "macos:content-research-agent:v1.0.0 (by /u/autonomous_research_agent)",
    ).strip()

    # Question trigger patterns for comment pain-point detection
    COMMENT_QUESTION_TRIGGERS: tuple[str, ...] = (
        "?",
        "how",
        "can you",
        "tutorial",
        "tried",
        "issue",
        "problem",
        "help",
        "why",
        "where",
        "what if",
        "doesn't work",
        "struggling",
    )

    # Logging
    LOG_LEVEL: str = os.getenv("LOG_LEVEL", "INFO").upper()

    @classmethod
    def ensure_directories(cls) -> None:
        """Ensure all required workspace directories exist."""
        cls.WORKSPACE_DIR.mkdir(parents=True, exist_ok=True)
        cls.DATA_DIR.mkdir(parents=True, exist_ok=True)
        cls.SESSIONS_DIR.mkdir(parents=True, exist_ok=True)
        cls.TEMP_AUDIO_DIR.mkdir(parents=True, exist_ok=True)


settings = Settings()
settings.ensure_directories()

# Configure package-wide logger (stderr so stdout remains clean JSON for CLI/MCP)
logging.basicConfig(
    level=getattr(logging, settings.LOG_LEVEL, logging.INFO),
    format="%(asctime)s [%(levelname)s] %(name)s: %(message)s",
)
logger = logging.getLogger("content_research_tools")
