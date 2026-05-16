"""Structured logging for the CUET RAG API.

Provides JSON-formatted log output for production and
colored human-readable output for development.

Log files are written to apps/api/logs/ with rotation:
  - app.log       General application logs
  - rag.log       RAG pipeline queries, timing, confidence
  - requests.log  HTTP request/response pairs
  - error.log     Errors only (all services)

Usage:
    from logger import get_logger, setup_logging

    setup_logging()                    # Call once at startup
    log = get_logger("rag")            # Get a named logger
    log.info("Query processed", extra={"extra_data": {"user_id": "..."}})
"""

from __future__ import annotations

import json
import logging
import os
import sys
from datetime import datetime, timezone
from logging.handlers import RotatingFileHandler
from typing import Any

# ── Log directory ────────────────────────────────────────
LOG_DIR = os.path.join(os.path.dirname(os.path.abspath(__file__)), "logs")
os.makedirs(LOG_DIR, exist_ok=True)


class JSONFormatter(logging.Formatter):
    """Formats log records as JSON lines for structured logging."""

    def format(self, record: logging.LogRecord) -> str:
        log_entry: dict[str, Any] = {
            "timestamp": datetime.now(timezone.utc).isoformat(),
            "level": record.levelname,
            "logger": record.name,
            "message": record.getMessage(),
            "module": record.module,
            "function": record.funcName,
            "line": record.lineno,
        }

        if hasattr(record, "extra_data") and isinstance(record.extra_data, dict):
            log_entry["data"] = record.extra_data

        if record.exc_info and record.exc_info[0] is not None:
            log_entry["exception"] = {
                "type": record.exc_info[0].__name__,
                "message": str(record.exc_info[1]),
                "traceback": self.formatException(record.exc_info),
            }

        return json.dumps(log_entry, default=str)


class DevFormatter(logging.Formatter):
    """Human-readable colored formatter for development."""

    COLORS = {
        "DEBUG": "\033[36m",
        "INFO": "\033[32m",
        "WARNING": "\033[33m",
        "ERROR": "\033[31m",
        "CRITICAL": "\033[35m",
    }
    RESET = "\033[0m"
    DIM = "\033[90m"

    def format(self, record: logging.LogRecord) -> str:
        color = self.COLORS.get(record.levelname, "")
        ts = datetime.now().strftime("%H:%M:%S.%f")[:-3]

        msg = f"{color}[{ts}] {record.levelname:8s}{self.RESET} "
        msg += f"{self.DIM}{record.name}{self.RESET} -> {record.getMessage()}"

        if hasattr(record, "extra_data") and record.extra_data:
            for k, v in record.extra_data.items():
                msg += f"\n    {color}|{self.RESET} {k}={v}"

        if record.exc_info and record.exc_info[0]:
            msg += f"\n{self.formatException(record.exc_info)}"

        return msg


def _add_file_handler(
    logger_inst: logging.Logger,
    filename: str,
    level: int = logging.DEBUG,
    max_bytes: int = 10 * 1024 * 1024,
    backup_count: int = 5,
) -> None:
    """Attach a rotating JSON file handler to a logger."""
    handler = RotatingFileHandler(
        os.path.join(LOG_DIR, filename),
        maxBytes=max_bytes,
        backupCount=backup_count,
    )
    handler.setLevel(level)
    handler.setFormatter(JSONFormatter())
    logger_inst.addHandler(handler)


def setup_logging(
    level: str = "INFO",
    dev_mode: bool | None = None,
) -> None:
    """Configure the logging system. Call once at startup.

    Args:
        level: Minimum log level (DEBUG, INFO, WARNING, ERROR).
        dev_mode: True for colored console, False for JSON.
                  Auto-detected from LOG_ENV if not specified.
    """
    if dev_mode is None:
        dev_mode = os.environ.get("LOG_ENV", "dev") != "production"

    env_level = os.environ.get("LOG_LEVEL", level).upper()
    root = logging.getLogger()
    root.setLevel(getattr(logging, env_level, logging.INFO))
    root.handlers.clear()

    # Console handler — force UTF-8 to avoid cp1252 crashes on Windows
    stream = open(sys.stdout.fileno(), mode='w', encoding='utf-8', closefd=False)
    console = logging.StreamHandler(stream)
    console.setFormatter(DevFormatter() if dev_mode else JSONFormatter())
    root.addHandler(console)

    # General app log (all levels)
    _add_file_handler(root, "app.log")

    # Error-only log
    _add_file_handler(root, "error.log", level=logging.ERROR, backup_count=10)

    # Request log
    _add_file_handler(logging.getLogger("requests"), "requests.log")

    # RAG-specific log
    _add_file_handler(logging.getLogger("rag"), "rag.log")

    logging.getLogger("uvicorn.access").setLevel(logging.WARNING)

    root_logger = get_logger("startup")
    root_logger.info(
        "Logging initialized",
        extra={"extra_data": {"level": env_level, "dev_mode": dev_mode, "log_dir": LOG_DIR}},
    )


def get_logger(name: str = "app") -> logging.Logger:
    """Get a named logger."""
    return logging.getLogger(name)
