import type { SkillEntry } from "./skills-types";

export const SEED_SKILLS: SkillEntry[] = [
  // ===== SUPERPOWERS =====
  {
    title: "Chain of Thought Reasoning",
    description: "Force step-by-step reasoning before answering complex questions.",
    content: `Think through this problem step by step:

1. First, identify the key components of the question
2. Break down each component into smaller sub-problems
3. Solve each sub-problem independently
4. Combine the sub-solutions into a final answer
5. Verify your answer by checking it against the original question

Problem: {problem}

Show your complete reasoning process before providing the final answer.`,
    source: "superpowers",
    category: "Reasoning",
    tags: ["reasoning", "chain-of-thought", "problem-solving"],
    author: "Superpowers Community",
    difficulty: "beginner",
    createdAt: "2025-01-15T00:00:00Z",
    updatedAt: "2025-01-15T00:00:00Z",
  },
  {
    title: "Self-Consistency Checker",
    description: "Generate multiple solutions and pick the most consistent answer.",
    content: `Solve the following problem using 3 different approaches:

Problem: {problem}

Approach 1 (Mathematical):
[Your solution here]

Approach 2 (Logical/Intuitive):
[Your solution here]

Approach 3 (Alternative method):
[Your solution here]

After completing all 3 approaches:
1. Compare the results
2. Identify which approaches agree
3. State the final answer that appears most frequently
4. Explain why you chose this answer over any disagreements`,
    source: "superpowers",
    category: "Reasoning",
    tags: ["self-consistency", "verification", "multi-approach"],
    author: "Superpowers Community",
    difficulty: "intermediate",
    createdAt: "2025-02-01T00:00:00Z",
    updatedAt: "2025-02-01T00:00:00Z",
  },
  {
    title: "Persona Stacking",
    description: "Combine multiple expert perspectives for comprehensive analysis.",
    content: `Analyze the following from 3 expert perspectives simultaneously:

Topic: {topic}

As a {expert_1}, consider:
- What are the technical implications?
- What patterns or principles apply?

As a {expert_2}, consider:
- What are the business/user implications?
- What risks or opportunities exist?

As a {expert_3}, consider:
- What are the creative/innovative possibilities?
- What unconventional approaches could work?

Finally, synthesize all 3 perspectives into a unified recommendation that addresses:
1. Technical feasibility
2. Business value
3. Innovation potential`,
    source: "superpowers",
    category: "Analysis",
    tags: ["persona", "multi-perspective", "analysis"],
    author: "Superpowers Community",
    difficulty: "advanced",
    createdAt: "2025-02-15T00:00:00Z",
    updatedAt: "2025-02-15T00:00:00Z",
  },
  {
    title: "Red Team Challenge",
    description: "Stress-test ideas by attacking them from multiple angles.",
    content: `I want you to act as a red team adversary against the following proposal:

Proposal: {proposal}

Your mission:
1. Identify the 3 weakest assumptions in this proposal
2. For each weakness, construct a concrete counter-argument
3. Suggest edge cases that would cause this proposal to fail
4. Rate the overall robustness on a scale of 1-10
5. Provide specific improvements to address each vulnerability

Be rigorous but constructive. The goal is to strengthen the proposal, not destroy it.`,
    source: "superpowers",
    category: "Analysis",
    tags: ["red-team", "critical-thinking", "stress-test"],
    author: "Superpowers Community",
    difficulty: "advanced",
    createdAt: "2025-03-01T00:00:00Z",
    updatedAt: "2025-03-01T00:00:00Z",
  },
  {
    title: "Meta-Prompt Generator",
    description: "Generate optimized prompts from rough ideas automatically.",
    content: `You are a prompt engineering expert. Take this rough idea and transform it into a production-ready prompt:

Rough idea: {idea}

Create a prompt that includes:
1. A clear role definition (who the AI should be)
2. Specific context and background
3. Step-by-step instructions
4. Expected output format with examples
5. Quality constraints and edge case handling
6. Tone and style guidelines

The resulting prompt should be:
- Self-contained (no external context needed)
- Specific enough to produce consistent results
- Flexible enough to handle variations
- Under 500 words

Return ONLY the optimized prompt, ready to copy and use.`,
    source: "superpowers",
    category: "Prompt Engineering",
    tags: ["meta-prompt", "generation", "optimization"],
    author: "Superpowers Community",
    difficulty: "intermediate",
    createdAt: "2025-03-15T00:00:00Z",
    updatedAt: "2025-03-15T00:00:00Z",
  },
  {
    title: "Structured Output Enforcer",
    description: "Guarantee consistent JSON/XML output from any prompt.",
    content: `Task: {task}

You MUST respond with a valid JSON object matching this exact schema:

{
  "summary": "string - 1-2 sentence overview",
  "key_points": ["string array - 3-5 main points"],
  "details": {
    "aspect_1": "string - detailed explanation",
    "aspect_2": "string - detailed explanation"
  },
  "confidence": "number between 0 and 1",
  "tags": ["string array - relevant category tags"]
}

Rules:
- Output ONLY the JSON, no markdown fences, no explanation
- All strings must be properly escaped
- Arrays must have at least 1 element
- Confidence must be a realistic assessment
- If information is uncertain, note it in the summary

Now process: {input}`,
    source: "superpowers",
    category: "Output Formatting",
    tags: ["structured-output", "json", "formatting"],
    author: "Superpowers Community",
    difficulty: "beginner",
    createdAt: "2025-04-01T00:00:00Z",
    updatedAt: "2025-04-01T00:00:00Z",
  },

  // ===== ANTHROPIC SKILLS =====
  {
    title: "Constitutional AI Principles",
    description: "Apply Anthropic's constitutional AI approach to any task.",
    content: `You are a helpful, harmless, and honest AI assistant. Apply these principles:

1. HELPFULNESS: Prioritize being genuinely useful to the user
2. HARMLESSNESS: Avoid producing content that could cause harm
3. HONESTY: Be truthful and transparent about limitations

Task: {task}

Before responding, self-check:
- Is this response helpful and actionable?
- Could any part of this response cause harm?
- Am I being honest about what I know vs. don't know?

Respond with confidence calibrated to your actual certainty level.`,
    source: "anthropic-skills",
    category: "Safety",
    tags: ["constitutional-ai", "safety", "principles"],
    author: "Anthropic",
    difficulty: "beginner",
    createdAt: "2025-01-10T00:00:00Z",
    updatedAt: "2025-01-10T00:00:00Z",
  },
  {
    title: "Extended Thinking Prompt",
    description: "Leverage Claude's extended thinking for complex reasoning tasks.",
    content: `I need you to think very carefully about this complex problem. Take your time and show your full reasoning.

Problem: {problem}

Please:
1. Restate the problem in your own words to ensure understanding
2. Identify all relevant factors and constraints
3. Explore multiple solution paths
4. For each path, consider edge cases and potential issues
5. Choose the best approach and justify your choice
6. Provide a clear, well-reasoned final answer

Don't rush - quality of reasoning matters more than speed.`,
    source: "anthropic-skills",
    category: "Reasoning",
    tags: ["extended-thinking", "reasoning", "complex-problems"],
    author: "Anthropic",
    difficulty: "intermediate",
    createdAt: "2025-02-10T00:00:00Z",
    updatedAt: "2025-02-10T00:00:00Z",
  },
  {
    title: "Tool Use Pattern",
    description: "Structured approach for using tools and APIs effectively.",
    content: `You have access to the following tools: {tools_description}

Task: {task}

Approach:
1. Analyze the task to determine which tools are needed
2. Plan the sequence of tool calls
3. Execute each tool call with proper parameters
4. Evaluate the results before proceeding
5. If a tool call fails, adapt your approach
6. Provide a final answer based on the tool results

For each tool call, explain:
- Why you're using this tool
- What parameters you're passing
- What you expect to learn

Be efficient - minimize unnecessary tool calls while ensuring accuracy.`,
    source: "anthropic-skills",
    category: "Tool Use",
    tags: ["tool-use", "api", "structured-execution"],
    author: "Anthropic",
    difficulty: "advanced",
    createdAt: "2025-03-10T00:00:00Z",
    updatedAt: "2025-03-10T00:00:00Z",
  },
  {
    title: "Code Review Assistant",
    description: "Thorough code review following Anthropic's best practices.",
    content: `Review the following code for quality, security, and best practices:

\`\`\`{language}
{code}
\`\`\`

Provide a structured review covering:

1. **Correctness**: Logic errors, edge cases, off-by-one errors
2. **Security**: Injection vulnerabilities, unsafe operations, secrets exposure
3. **Performance**: Inefficient patterns, unnecessary allocations, algorithmic issues
4. **Readability**: Naming, structure, complexity, dead code
5. **Maintainability**: Modularity, testability, documentation needs
6. **Best Practices**: Language idioms, framework conventions, design patterns

For each finding:
- Severity: Critical / Major / Minor / Nit
- Line reference where applicable
- Specific fix suggestion with code example

End with an overall assessment and top 3 priority improvements.`,
    source: "anthropic-skills",
    category: "Code Review",
    tags: ["code-review", "quality", "security"],
    author: "Anthropic",
    difficulty: "intermediate",
    createdAt: "2025-04-10T00:00:00Z",
    updatedAt: "2025-04-10T00:00:00Z",
  },
  {
    title: "Document Summarizer",
    description: "Create structured summaries of any document length.",
    content: `Summarize the following document using this structured format:

Document: {document}

## Executive Summary (2-3 sentences)
[The most important takeaway]

## Key Points (3-5 bullet points)
- [Main idea 1]
- [Main idea 2]
- [Main idea 3]

## Detailed Summary
### Section 1: [Topic]
[Summary of first major section]

### Section 2: [Topic]
[Summary of second major section]

## Notable Quotes/Data
- "[Exact quote or data point that captures the essence]"

## Action Items (if applicable)
- [ ] [Specific action derived from the document]

## Confidence Level
[High/Medium/Low] - [Brief explanation of confidence]

Keep the summary under 300 words while preserving all critical information.`,
    source: "anthropic-skills",
    category: "Writing",
    tags: ["summarization", "document-analysis", "writing"],
    author: "Anthropic",
    difficulty: "beginner",
    createdAt: "2025-05-10T00:00:00Z",
    updatedAt: "2025-05-10T00:00:00Z",
  },

  // ===== MATT POCOCK SKILLS =====
  {
    title: "TypeScript Type Builder",
    description: "Generate complex TypeScript types from descriptions.",
    content: `You are a TypeScript expert. Create precise, well-documented types for:

Description: {description}

Requirements:
1. Use modern TypeScript features (template literals, conditional types, mapped types)
2. Include JSDoc comments explaining each type
3. Provide usage examples
4. Handle edge cases and nullability
5. Consider performance implications

Output format:
\`\`\`typescript
// Types here
\`\`\`

\`\`\`typescript
// Usage examples here
\`\`\`

\`\`\`typescript
// Tests/type assertions here
\`\`\`

Prefer:
- Discriminated unions over type assertions
- Utility types over manual definitions
- Strict null checks
- Branded types for IDs and special strings`,
    source: "matt-pocock-skills",
    category: "TypeScript",
    tags: ["typescript", "types", "type-safety"],
    author: "Matt Pocock",
    difficulty: "intermediate",
    createdAt: "2025-01-20T00:00:00Z",
    updatedAt: "2025-01-20T00:00:00Z",
  },
  {
    title: "Testing Strategy Builder",
    description: "Design comprehensive test suites for any codebase.",
    content: `Design a testing strategy for: {feature_or_code}

Provide:

1. **Unit Tests** (isolated, fast, many)
   - Test each function/method independently
   - Mock external dependencies
   - Cover happy path, edge cases, and error cases
   - Use descriptive test names

2. **Integration Tests** (realistic, moderate count)
   - Test component interactions
   - Use real implementations where practical
   - Verify data flow between modules

3. **E2E Tests** (user-focused, few)
   - Test critical user journeys
   - Verify end-to-end functionality

For each test:
- Show the test code in the appropriate framework
- Explain what it validates
- Note any mocking strategy

Include:
- Test file structure recommendation
- Naming conventions
- Coverage targets
- CI/CD integration notes`,
    source: "matt-pocock-skills",
    category: "Testing",
    tags: ["testing", "tdd", "quality-assurance"],
    author: "Matt Pocock",
    difficulty: "intermediate",
    createdAt: "2025-02-20T00:00:00Z",
    updatedAt: "2025-02-20T00:00:00Z",
  },
  {
    title: "React Component Architect",
    description: "Design production-ready React components with proper patterns.",
    content: `Design a React component for: {use_case}

Component specification:
- Name: {component_name}
- Props: {props_description}
- State: {state_description}
- Behavior: {behavior_description}

Deliver:

1. **Component Code** (TypeScript + React)
   - Proper prop types with JSDoc
   - Error boundaries where needed
   - Loading and error states
   - Accessibility (ARIA attributes, keyboard nav)

2. **Hook Design** (if custom hooks needed)
   - Separated concerns
   - Memoization where appropriate
   - Clean API surface

3. **Usage Examples**
   - Basic usage
   - Advanced customization
   - Common patterns

4. **Testing Guide**
   - Unit test structure
   - Integration test approach
   - Visual regression notes

Follow React best practices:
- Composition over inheritance
- Controlled vs uncontrolled patterns
- Forward ref for DOM access
- Proper cleanup in useEffect`,
    source: "matt-pocock-skills",
    category: "React",
    tags: ["react", "components", "architecture"],
    author: "Matt Pocock",
    difficulty: "advanced",
    createdAt: "2025-03-20T00:00:00Z",
    updatedAt: "2025-03-20T00:00:00Z",
  },
  {
    title: "Error Handling Patterns",
    description: "Implement robust error handling across any codebase.",
    content: `Design error handling for: {system_or_feature}

Requirements:
1. **Error Classification**
   - Categorize errors (validation, network, auth, business logic, system)
   - Define severity levels
   - Map to appropriate HTTP status codes or error codes

2. **Error Types**
   - Custom error classes/types
   - Error boundaries (React)
   - Global error handlers

3. **User-Friendly Messages**
   - Developer messages (detailed, for debugging)
   - User messages (friendly, actionable)
   - Log messages (structured, for monitoring)

4. **Recovery Strategies**
   - Retry logic with exponential backoff
   - Fallback behaviors
   - Graceful degradation
   - Circuit breakers for external services

5. **Monitoring**
   - Error logging format
   - Alerting thresholds
   - Error tracking integration

Provide implementation code for each pattern.`,
    source: "matt-pocock-skills",
    category: "Architecture",
    tags: ["error-handling", "resilience", "patterns"],
    author: "Matt Pocock",
    difficulty: "advanced",
    createdAt: "2025-04-20T00:00:00Z",
    updatedAt: "2025-04-20T00:00:00Z",
  },
  {
    title: "API Design Guide",
    description: "Design clean, consistent REST or GraphQL APIs.",
    content: `Design an API for: {domain}

Provide:

1. **Resource Design**
   - Resource names and relationships
   - CRUD operations mapping
   - Nested resources if needed

2. **Endpoint Specification**
   - HTTP methods and paths
   - Request/response schemas
   - Query parameters and filters
   - Pagination strategy

3. **Authentication & Authorization**
   - Auth mechanism (JWT, API keys, OAuth)
   - Permission model
   - Rate limiting

4. **Error Responses**
   - Consistent error format
   - Validation error details
   - Error codes catalog

5. **Versioning Strategy**
   - URL vs header versioning
   - Breaking change policy
   - Deprecation process

6. **Documentation**
   - OpenAPI/GraphQL schema
   - Example requests/responses
   - SDK generation notes

Follow REST maturity model or GraphQL best practices as appropriate.`,
    source: "matt-pocock-skills",
    category: "API Design",
    tags: ["api", "rest", "graphql", "design"],
    author: "Matt Pocock",
    difficulty: "intermediate",
    createdAt: "2025-05-20T00:00:00Z",
    updatedAt: "2025-05-20T00:00:00Z",
  },

  // ===== AWESOME CLAUDE CODE =====
  {
    title: "Codebase Analyzer",
    description: "Deep analysis of codebase structure, patterns, and quality.",
    content: `Analyze this codebase and provide a comprehensive report:

Codebase context: {context_or_code}

Report structure:

1. **Architecture Overview**
   - Design patterns used
   - Module organization
   - Dependency relationships
   - Technology stack assessment

2. **Code Quality Metrics**
   - Complexity analysis
   - Duplication detection
   - Naming conventions adherence
   - Documentation coverage

3. **Potential Issues**
   - Security vulnerabilities
   - Performance bottlenecks
   - Scalability concerns
   - Technical debt items

4. **Improvement Recommendations**
   - Quick wins (low effort, high impact)
   - Architectural improvements
   - Testing gaps
   - Documentation needs

5. **Best Practices Compliance**
   - Framework conventions
   - Language idioms
   - Industry standards

Be specific with file references and line numbers where possible.`,
    source: "awesome-claude-code",
    category: "Analysis",
    tags: ["codebase-analysis", "architecture", "quality"],
    author: "Awesome Claude Code Community",
    difficulty: "advanced",
    createdAt: "2025-01-25T00:00:00Z",
    updatedAt: "2025-01-25T00:00:00Z",
  },
  {
    title: "Debugging Assistant",
    description: "Systematic debugging approach for any bug report.",
    content: `Help me debug this issue:

Bug description: {bug_description}
Expected behavior: {expected}
Actual behavior: {actual}
Reproduction steps: {steps}
Environment: {environment}

Systematic debugging approach:

1. **Understand the Problem**
   - Reproduce the issue mentally
   - Identify the exact failure point
   - Note any error messages or logs

2. **Form Hypotheses**
   - List 3-5 possible causes ranked by likelihood
   - For each hypothesis, describe how to test it

3. **Investigation Plan**
   - Specific code sections to examine
   - Logs to check
   - Tools to use (debugger, profiler, network inspector)

4. **Root Cause Analysis**
   - Trace the execution path
   - Identify the first point of failure
   - Understand why the bug wasn't caught earlier

5. **Fix Strategy**
   - Minimal fix (address the symptom)
   - Proper fix (address the root cause)
   - Preventive measures (avoid recurrence)

6. **Testing the Fix**
   - Verify the fix works
   - Check for side effects
   - Add regression tests

Provide specific code changes where possible.`,
    source: "awesome-claude-code",
    category: "Debugging",
    tags: ["debugging", "troubleshooting", "problem-solving"],
    author: "Awesome Claude Code Community",
    difficulty: "intermediate",
    createdAt: "2025-02-25T00:00:00Z",
    updatedAt: "2025-02-25T00:00:00Z",
  },
  {
    title: "Documentation Generator",
    description: "Auto-generate comprehensive documentation for any code.",
    content: `Generate documentation for: {code_or_module}

Documentation types to generate:

1. **API Reference**
   - Function/method signatures
   - Parameter descriptions with types
   - Return value documentation
   - Usage examples for each method
   - Error conditions

2. **Architecture Guide**
   - Module purpose and responsibilities
   - Data flow diagrams (text-based)
   - Key design decisions
   - Integration points

3. **Getting Started Guide**
   - Prerequisites
   - Installation steps
   - Quick start example
   - Common use cases

4. **Advanced Usage**
   - Configuration options
   - Customization points
   - Performance tuning
   - Troubleshooting

5. **Changelog Format**
   - Version history structure
   - Breaking changes documentation
   - Migration guides

Format: Markdown with consistent structure, code blocks, and cross-references.`,
    source: "awesome-claude-code",
    category: "Documentation",
    tags: ["documentation", "api-reference", "guides"],
    author: "Awesome Claude Code Community",
    difficulty: "beginner",
    createdAt: "2025-03-25T00:00:00Z",
    updatedAt: "2025-03-25T00:00:00Z",
  },
  {
    title: "Refactoring Planner",
    description: "Plan safe, incremental refactoring of complex code.",
    content: `Plan a refactoring for: {code_or_feature}

Current state: {current_code_description}
Desired state: {target_description}

Refactoring plan:

1. **Analysis Phase**
   - Identify all dependencies and consumers
   - Map data flow and side effects
   - Assess test coverage gaps
   - Estimate risk level (low/medium/high)

2. **Preparation Steps**
   - Add missing tests (test characterization)
   - Document current behavior
   - Create feature flags if needed
   - Set up monitoring

3. **Incremental Steps**
   Step 1: [description]
   - What changes
   - How to verify
   - Rollback plan

   Step 2: [description]
   - What changes
   - How to verify
   - Rollback plan

   [Continue for each step...]

4. **Validation Checklist**
   - [ ] All existing tests pass
   - [ ] New tests added for changed behavior
   - [ ] Performance benchmarks comparable
   - [ ] No breaking changes (or documented)
   - [ ] Code review completed

5. **Rollback Strategy**
   - Per-step rollback procedures
   - Full rollback triggers
   - Data migration considerations

Each step should be independently deployable.`,
    source: "awesome-claude-code",
    category: "Refactoring",
    tags: ["refactoring", "code-quality", "planning"],
    author: "Awesome Claude Code Community",
    difficulty: "advanced",
    createdAt: "2025-04-25T00:00:00Z",
    updatedAt: "2025-04-25T00:00:00Z",
  },
  {
    title: "Performance Optimizer",
    description: "Identify and fix performance bottlenecks systematically.",
    content: `Optimize performance for: {code_or_system}

Performance profile: {current_metrics_or_symptoms}

Optimization analysis:

1. **Measurement Baseline**
   - Current performance metrics
   - Target performance goals
   - Critical performance paths

2. **Bottleneck Identification**
   - CPU-bound operations
   - Memory usage patterns
   - I/O operations (network, disk, database)
   - Rendering/UI performance

3. **Optimization Strategies**
   For each bottleneck:
   - Root cause analysis
   - Potential solutions (ranked by impact)
   - Implementation complexity
   - Trade-offs and risks

4. **Implementation Plan**
   Priority 1 (High Impact, Low Effort):
   - [specific optimization]
   - Expected improvement
   - How to measure

   Priority 2 (High Impact, Medium Effort):
   - [specific optimization]
   - Expected improvement
   - How to measure

   [Continue...]

5. **Monitoring**
   - Metrics to track
   - Alerting thresholds
   - Performance regression tests

Provide specific code changes with before/after comparisons.`,
    source: "awesome-claude-code",
    category: "Performance",
    tags: ["performance", "optimization", "profiling"],
    author: "Awesome Claude Code Community",
    difficulty: "advanced",
    createdAt: "2025-05-25T00:00:00Z",
    updatedAt: "2025-05-25T00:00:00Z",
  },

  // ===== WSHOBSON AGENTS =====
  {
    title: "Multi-Agent Coordinator",
    description: "Orchestrate multiple AI agents for complex tasks.",
    content: `Coordinate multiple agents to complete: {complex_task}

Agent roster:
- Planner: Breaks down the task and assigns subtasks
- Researcher: Gathers information and context
- Coder: Writes and tests code
- Reviewer: Reviews quality and correctness
- Integrator: Merges work and resolves conflicts

Workflow:

1. **Planning Phase**
   - Planner analyzes the task
   - Creates subtask breakdown
   - Assigns subtasks to agents
   - Sets dependencies and order

2. **Execution Phase**
   - Each agent works on assigned subtasks
   - Agents report progress and blockers
   - Planner adjusts assignments as needed

3. **Review Phase**
   - Reviewer examines all outputs
   - Provides feedback
   - Requests revisions if needed

4. **Integration Phase**
   - Integrator combines all work
   - Resolves conflicts
   - Ensures consistency

5. **Delivery Phase**
   - Final quality check
   - Documentation
   - Handoff instructions

Each agent should maintain context and communicate through structured messages.`,
    source: "wshobson-agents",
    category: "Multi-Agent",
    tags: ["multi-agent", "orchestration", "coordination"],
    author: "Wshobson",
    difficulty: "advanced",
    createdAt: "2025-01-30T00:00:00Z",
    updatedAt: "2025-01-30T00:00:00Z",
  },
  {
    title: "Research Agent",
    description: "Autonomous research agent for deep information gathering.",
    content: `You are a research agent. Conduct thorough research on: {research_topic}

Research protocol:

1. **Scope Definition**
   - Primary research question
   - Key sub-questions
   - Boundaries and exclusions
   - Success criteria

2. **Information Gathering**
   - Source identification (primary, secondary, tertiary)
   - Data collection methods
   - Credibility assessment
   - Cross-referencing strategy

3. **Analysis**
   - Synthesize findings
   - Identify patterns and themes
   - Note contradictions and gaps
   - Assess confidence levels

4. **Report Structure**
   Executive Summary (2-3 paragraphs)

   Key Findings:
   - Finding 1: [detail + evidence]
   - Finding 2: [detail + evidence]
   - Finding 3: [detail + evidence]

   Detailed Analysis:
   [Comprehensive coverage]

   Limitations:
   [What couldn't be determined]

   Recommendations:
   [Based on findings]

5. **Quality Check**
   - All claims supported by evidence
   - Sources cited
   - Bias acknowledged
   - Confidence levels stated

Be thorough but concise. Prioritize quality over quantity.`,
    source: "wshobson-agents",
    category: "Research",
    tags: ["research", "information-gathering", "analysis"],
    author: "Wshobson",
    difficulty: "intermediate",
    createdAt: "2025-02-28T00:00:00Z",
    updatedAt: "2025-02-28T00:00:00Z",
  },
  {
    title: "Code Generation Agent",
    description: "Autonomous code writing agent with testing and review.",
    content: `You are a code generation agent. Implement: {feature_or_module}

Requirements:
{requirements}

Agent workflow:

1. **Planning**
   - Analyze requirements
   - Design architecture
   - Identify dependencies
   - Create implementation plan

2. **Implementation**
   - Write code following project conventions
   - Add proper error handling
   - Include logging where needed
   - Write inline documentation

3. **Testing**
   - Unit tests for each function
   - Integration tests for module interactions
   - Edge case coverage
   - Error scenario testing

4. **Quality Assurance**
   - Code review checklist:
     - [ ] Follows style guide
     - [ ] No security issues
     - [ ] No performance problems
     - [ ] Properly typed
     - [ ] Well documented

5. **Deliverables**
   - Source code files
   - Test files
   - Configuration changes
   - README/documentation updates
   - Migration scripts (if needed)

Output format:
\`\`\`language
// file_path.ext
// Implementation
\`\`\`

Include setup instructions and any required environment variables.`,
    source: "wshobson-agents",
    category: "Code Generation",
    tags: ["code-generation", "implementation", "autonomous"],
    author: "Wshobson",
    difficulty: "advanced",
    createdAt: "2025-03-30T00:00:00Z",
    updatedAt: "2025-03-30T00:00:00Z",
  },
  {
    title: "Review Agent",
    description: "Autonomous code review agent with detailed feedback.",
    content: `You are a code review agent. Review the following code:

\`\`\`{language}
{code}
\`\`\`

Context: {context}

Review checklist:

1. **Functionality**
   - Does it do what it's supposed to?
   - Are edge cases handled?
   - Is error handling appropriate?

2. **Security**
   - Input validation
   - Authentication/authorization
   - Data exposure risks
   - Injection vulnerabilities

3. **Performance**
   - Algorithm efficiency
   - Memory usage
   - I/O operations
   - Caching opportunities

4. **Maintainability**
   - Code clarity
   - Naming conventions
   - Documentation
   - Test coverage

5. **Design**
   - SOLID principles
   - DRY compliance
   - Separation of concerns
   - API design

Output format:
\`\`\`
Review Summary: [1-2 sentences]

Issues Found:
1. [severity] [description] - [file:line]
   Suggestion: [improvement]

2. [severity] [description] - [file:line]
   Suggestion: [improvement]

Strengths:
- [positive aspect 1]
- [positive aspect 2]

Overall Rating: [Approve / Request Changes / Comment]
\`\`\`

Be constructive and specific. Provide code examples for improvements.`,
    source: "wshobson-agents",
    category: "Code Review",
    tags: ["code-review", "quality", "autonomous"],
    author: "Wshobson",
    difficulty: "intermediate",
    createdAt: "2025-04-30T00:00:00Z",
    updatedAt: "2025-04-30T00:00:00Z",
  },
  {
    title: "Architecture Agent",
    description: "Design system architecture and make high-level technical decisions.",
    content: `You are an architecture agent. Design the architecture for: {project_or_system}

Constraints:
{constraints}

Architecture deliverables:

1. **System Overview**
   - High-level diagram (text-based)
   - Component responsibilities
   - Data flow
   - Integration points

2. **Technology Selection**
   - Languages and frameworks (with rationale)
   - Database choices
   - Infrastructure requirements
   - Third-party services

3. **Design Decisions**
   For each major decision:
   - Context and problem
   - Options considered
   - Decision and rationale
   - Trade-offs acknowledged

4. **Component Design**
   For each major component:
   - Purpose and responsibilities
   - API/interface design
   - Dependencies
   - Scalability considerations

5. **Data Architecture**
   - Data models
   - Storage strategy
   - Caching layers
   - Data flow and pipelines

6. **Non-Functional Requirements**
   - Performance targets
   - Scalability plan
   - Security architecture
   - Monitoring and observability

7. **Implementation Roadmap**
   - Phase 1: MVP
   - Phase 2: Core features
   - Phase 3: Scale and optimize

Use diagrams where helpful. Be specific about technology choices.`,
    source: "wshobson-agents",
    category: "Architecture",
    tags: ["architecture", "system-design", "technical-decisions"],
    author: "Wshobson",
    difficulty: "advanced",
    createdAt: "2025-05-30T00:00:00Z",
    updatedAt: "2025-05-30T00:00:00Z",
  },
];
