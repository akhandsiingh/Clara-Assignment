# Clara Answers Automation Pipeline

This project implements an automation workflow for generating a preliminary Retell AI agent configuration from demo call transcripts.

## Pipeline A (Demo → Agent v1)

The workflow performs the following steps:

1. Parse demo call transcript
2. Extract structured account memo
3. Generate Retell agent configuration (prompt + routing logic)
4. Convert output into JSON file

### Workflow Structure
Manual Trigger
↓
Code Node (Extract Account Memo)
↓
Code Node (Generate Agent Spec)
↓
Convert to JSON
↓
Write File to Disk

## Current Status

The core automation logic is implemented and working:

- Transcript parsing
- Structured memo generation
- Retell agent prompt generation

Due to Docker filesystem permission issues, the final step that writes the generated `agent_spec_v1.json` file to disk is currently not functioning.

However, the JSON agent configuration is successfully produced within the n8n workflow output.

## Project Structure
clara-automation/
│
├── docker-compose.yml
├── dataset/
├── outputs/
├── workflows/
├── README.md

## Running the Project

1. Install Docker
2. Start n8n:

3. Open:

4. Execute the workflow.

## Notes

This repository demonstrates the automation logic for **Pipeline A (Demo → Agent v1)**.

Future improvements include:

- Onboarding update pipeline (v2)
- Account memo versioning
- Changelog generation
