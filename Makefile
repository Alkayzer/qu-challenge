.PHONY: help install build clean \
    dev dev-client dev-server dev-local dev-local-stop dev-local-logs \
    test test-client test-server \
    compose-up compose-down compose-build compose-logs

.DEFAULT_GOAL := help

SHELL := /bin/bash
ROOT_DIR := $(abspath $(dir $(lastword $(MAKEFILE_LIST))))
CLIENT_DIR := $(ROOT_DIR)/client
SERVER_DIR := $(ROOT_DIR)/server
SCRIPT_DIR := $(ROOT_DIR)/scripts
DOCKER_COMPOSE ?= docker compose
PID_DIR := $(ROOT_DIR)/.pids
LOG_DIR := $(ROOT_DIR)/logs

help:
	@echo "Available targets:"
	@echo "  install        - Install deps in client and server"
	@echo "  build          - Build client and server"
	@echo "  clean          - Remove node_modules and build artifacts"
	@echo "  dev            - Run docker compose up (client + server)"
	@echo "  dev-client     - Run client dev server (vite)"
	@echo "  dev-server     - Run server in dev (ts-node)"
	@echo "  test           - Run all tests (client + server)"
	@echo "  test-client    - Run client tests"
	@echo "  test-server    - Run server tests"
	@echo "  compose-up     - docker compose up"
	@echo "  compose-down   - docker compose down"
	@echo "  compose-build  - docker compose build"
	@echo "  compose-logs   - docker compose logs -f"

install:
	@echo "Installing server deps..."
	@cd $(SERVER_DIR) && npm i --silent
	@echo "Installing client deps..."
	@cd $(CLIENT_DIR) && npm i --silent

build:
	@echo "Building server..."
	@cd $(SERVER_DIR) && npm run build --silent
	@echo "Building client..."
	@cd $(CLIENT_DIR) && npm run build --silent

clean:
	@echo "Cleaning server..."
	@rm -rf $(SERVER_DIR)/node_modules $(SERVER_DIR)/dist
	@echo "Cleaning client..."
	@rm -rf $(CLIENT_DIR)/node_modules $(CLIENT_DIR)/dist

# Local development without Docker

dev-client:
	@cd $(CLIENT_DIR) && npm run dev

dev-server:
	@cd $(SERVER_DIR) && npm run dev

# Run both server and client locally in background
dev-local:
	@mkdir -p $(PID_DIR) $(LOG_DIR)
	@echo "Starting server in background..."
	@cd $(SERVER_DIR) && nohup npm run dev > $(LOG_DIR)/server.dev.log 2>&1 & echo $$! > $(PID_DIR)/server.pid
	@echo "Starting client in background..."
	@cd $(CLIENT_DIR) && nohup npm run dev > $(LOG_DIR)/client.dev.log 2>&1 & echo $$! > $(PID_DIR)/client.pid
	@echo "Server PID: $$(cat $(PID_DIR)/server.pid)"
	@echo "Client PID: $$(cat $(PID_DIR)/client.pid)"
	@echo "Logs: tail -f $(LOG_DIR)/*.dev.log (or 'make dev-local-logs')"

dev-local-stop:
	@echo "Stopping local background processes..."
	@if [ -f $(PID_DIR)/server.pid ]; then kill $$(cat $(PID_DIR)/server.pid) 2>/dev/null || true; rm -f $(PID_DIR)/server.pid; echo "Stopped server"; else echo "Server not running"; fi
	@if [ -f $(PID_DIR)/client.pid ]; then kill $$(cat $(PID_DIR)/client.pid) 2>/dev/null || true; rm -f $(PID_DIR)/client.pid; echo "Stopped client"; else echo "Client not running"; fi

dev-local-logs:
	@tail -f $(LOG_DIR)/*.dev.log

# Tests

test:
	@"$(SCRIPT_DIR)/test-all.sh"

test-client:
	@cd $(CLIENT_DIR) && npm run test --silent -- --run

test-server:
	@cd $(SERVER_DIR) && npm run test --silent -- --run

# Docker Compose helpers

dev:
	@$(DOCKER_COMPOSE) up -d
	@echo "Docker Compose services started in background (detached)."
	@echo "Use 'make compose-logs' to follow logs and 'make compose-down' to stop."

compose-up:
	@$(DOCKER_COMPOSE) up

compose-down:
	@$(DOCKER_COMPOSE) down

compose-build:
	@$(DOCKER_COMPOSE) build

compose-logs:
	@$(DOCKER_COMPOSE) logs -f 