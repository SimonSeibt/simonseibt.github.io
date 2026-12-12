---
layout: post
title: "AI Engineering in 2026: From Using Models to Building Reliable Systems"
date: 2026-12-12 12:00:00 +0100
description: A retrospective on AI Engineering in 2026, from model integration and agentic workflows to evaluation and reliable production systems.
tags: [AI Engineering, Agentic AI]
giscus_comments: false
related_posts: false
thumbnail: assets/img/ai-engineering-2026/hero-thumb.webp
---

<style>
  .ai-engineering-article {
    line-height: 1.7;
  }
  .ai-engineering-article .ai-article-deck {
    font-size: 1.15rem;
    color: var(--global-text-color-light, var(--global-text-color));
  }
  .ai-engineering-article hr {
    margin: 2.5rem 0 1.6rem;
    border: 0;
    border-top: 1px solid var(--global-divider-color, #d7dce4);
  }
  .ai-engineering-article h2,
  .ai-engineering-article h3 {
    scroll-margin-top: 5rem;
    font-weight: 600;
    line-height: 1.3;
  }
  .ai-engineering-article h2 {
    font-size: 1.55rem;
    margin-bottom: 0.9rem;
  }
  .ai-engineering-article h3 {
    font-size: 1.17rem;
    margin: 1.75rem 0 0.65rem;
  }
  .ai-article-toc {
    margin: 2rem 0;
    padding: 1rem 1.25rem;
    background: var(--global-code-bg-color, #f3f4f6);
    border: 1px solid var(--global-divider-color, #d7dce4);
    border-radius: 10px;
  }
  .ai-engineering-article .ai-article-toc h2 {
    font-size: 1rem;
    margin: 0 0 0.45rem;
  }
  .ai-article-toc ul {
    padding-inline-start: 1.2rem;
    margin: 0;
  }
  .ai-article-hero,
  .ai-article-figure {
    margin: 1.5rem 0;
  }
  .ai-article-hero img,
  .ai-article-figure img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 8px;
  }
  .ai-article-figure figcaption {
    margin-top: 0.6rem;
    color: var(--global-text-color-light, var(--global-text-color));
    font-size: 0.88rem;
    line-height: 1.5;
  }
  .ai-engineering-article a.ai-article-citation {
    color: var(--global-text-color);
  }
  .ai-article-references {
    list-style: none;
    padding: 0;
    margin: 0;
  }
  .ai-article-references li {
    display: grid;
    grid-template-columns: 2rem minmax(0, 1fr);
    gap: 0.4rem;
    margin-bottom: 0.75rem;
    scroll-margin-top: 5rem;
  }
</style>

<div class="ai-engineering-article" markdown="1">

<p class="ai-article-deck">A retrospective on what mattered in AI Engineering in 2026.</p>

<figure class="ai-article-hero">
  <img src="{{ '/assets/img/ai-engineering-2026/ai-engineering-hero.webp' | relative_url }}" srcset="{{ '/assets/img/ai-engineering-2026/hero-800.webp' | relative_url }} 800w, {{ '/assets/img/ai-engineering-2026/ai-engineering-hero.webp' | relative_url }} 1672w" sizes="(max-width: 850px) calc(100vw - 30px), 820px"
       width="1672" height="941" alt="Hand-drawn sketch of an AI model within a larger software system." fetchpriority="high">
</figure>

2026 was an exceptionally exciting year for AI Engineering. What surprised me most was the pace. Some developments I had expected to take years unfolded within months. AI-assisted development and multimodal models advanced rapidly, and AI capabilities became increasingly accessible through existing software ecosystems.

The question I kept coming back to was how to turn those new model capabilities into reliable applications.

In this article, I share my observations from 2026 and the engineering practices I would prioritize when building AI systems.

<nav class="ai-article-toc" aria-labelledby="ai-article-toc-title">
  <h2 id="ai-article-toc-title">In this article</h2>
  <ul>
    <li><a href="#model-and-system-design">Model capabilities and system design</a></li>
    <li><a href="#ai-engineering-stack">The AI Engineering stack</a></li>
    <li><a href="#agentic-ai-engineering">AI workflows and Agentic AI Engineering</a></li>
    <li><a href="#production-ai-engineering">Production AI Engineering: from feasibility to reliability</a></li>
    <li><a href="#technology-selection">Tools and technology selection</a></li>
    <li><a href="#engineering-trade-offs">Engineering priorities and trade-offs</a></li>
    <li><a href="#final-takeaway">Final takeaway</a></li>
    <li><a href="#ai-engineering-references">References</a></li>
  </ul>
</nav>

---

<h2 id="model-and-system-design">1. Model capabilities and system design</h2>

The availability of foundation models through APIs has changed the starting point for many AI projects, bringing model selection, prompting, and integration into focus alongside model development and training.

Once a model is integrated into an application, a number of architectural questions follow.

A model can generate a convincing answer, produce an image, or write code. But how do we know whether the answer is based on the right information, the image meets its requirements, or the code is maintainable? And how can we operate the application within realistic constraints on security, cost, and performance?

<figure class="ai-article-figure">
  <a href="{{ '/assets/img/ai-engineering-2026/model-to-system.webp' | relative_url }}"><img src="{{ '/assets/img/ai-engineering-2026/model-to-system.webp' | relative_url }}" width="1440" height="715" alt="Sketch illustrating complementary model-centric and system-centric engineering perspectives." loading="lazy" decoding="async"></a>
  <figcaption><strong>Figure 1.</strong> Model capabilities and system reliability as complementary engineering perspectives.</figcaption>
</figure>

For me, 2026 reinforced an important engineering principle. Much of the practical value of AI models comes from how well we turn their capabilities into reliable systems.

The importance of [system-level thinking in AI](https://papers.nips.cc/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf)&nbsp;<a class="ai-article-citation" href="#ai-engineering-ref-1" aria-label="Reference 1">[1]</a> has long been recognized. What made 2026 interesting was the pace at which the boundaries between model capabilities and system responsibilities changed. As models became more capable, some [architectural components could be simplified](https://www.anthropic.com/research/harness-design-long-running-apps)&nbsp;<a class="ai-article-citation" href="#ai-engineering-ref-2" aria-label="Reference 2">[2]</a>, while evaluation, observability, security, and reliability remained fundamental engineering concerns.

Three questions helped me look at this from an architectural perspective.

- **Model capability** – Can the model do it?
- **System reliability** – Can the system do it reliably?
- **Architectural efficiency** – How much engineering is actually necessary to achieve that reliability?

### AI Engineering, ML Engineering, and AI Research

It also helps to distinguish the primary objectives of three related disciplines.

<figure class="ai-article-figure">
  <a href="{{ '/assets/img/ai-engineering-2026/ai-disciplines.webp' | relative_url }}"><img src="{{ '/assets/img/ai-engineering-2026/ai-disciplines.webp' | relative_url }}" width="1440" height="810" alt="Hand-drawn comparison of AI Research, Machine Learning Engineering and AI Engineering." loading="lazy" decoding="async"></a>
  <figcaption><strong>Figure 2.</strong> Three complementary disciplines with distinct primary objectives and overlapping responsibilities.</figcaption>
</figure>

- **AI Research** focuses on advancing AI capabilities through new methods, model architectures, learning strategies, and scientific evaluation.
- **Machine Learning Engineering** focuses on developing, optimizing, deploying, and maintaining models. Data pipelines, training, inference infrastructure, and MLOps are central aspects.
- **AI Engineering** focuses on building applications and systems that leverage AI capabilities. Its scope includes software architecture, model integration, data and context management, workflows, evaluation, and operation.

These responsibilities overlap. An AI-driven application may require a specialized model or a novel research method.

I see AI Engineering as an important link between AI research and practical applications. It draws on expertise in research and ML engineering.

---

<h2 id="ai-engineering-stack">2. The AI Engineering stack</h2>

What does all of this mean for the AI Engineering stack? Four areas stood out to me in 2026.

<figure class="ai-article-figure">
  <a href="{{ '/assets/img/ai-engineering-2026/ai-system-stack.webp' | relative_url }}"><img src="{{ '/assets/img/ai-engineering-2026/ai-system-stack.webp' | relative_url }}" width="1440" height="795" alt="Sketch of a layered AI system architecture with software and platform foundations, models and data, orchestration, and application interfaces." loading="lazy" decoding="async"></a>
  <figcaption><strong>Figure 3.</strong> A conceptual AI Engineering stack. Evaluation, observability, security, and governance concern the system as a whole.</figcaption>
</figure>

### Software Engineering as the foundation

Despite the advances in [AI-assisted software development](https://openai.com/index/harness-engineering/)&nbsp;<a class="ai-article-citation" href="#ai-engineering-ref-3" aria-label="Reference 3">[3]</a>, established software engineering principles remained fundamental. OpenAI’s February report on an internal beta built with coding agents illustrated the importance of the development environment and feedback mechanisms in that project.

Architecture, interfaces, data structures, tests, and dependency management are still central to the work. Explicit interfaces and validation become especially important when components can behave differently across runs.

Given its AI ecosystem, Python remains a practical choice. Much of what matters here carries across languages. API design, asynchronous processing, version control, automated testing, containerization, and CI/CD apply across technology stacks.

### Model integration and model selection

Integrating foundation models means understanding tokenization, context windows, structured outputs, inference parameters, latency, and model limitations. Even syntactically valid JSON can contain semantically incorrect information. The application needs to validate it.

I prefer to design systems so that models can be replaced where their capabilities and interfaces allow it. The choice depends on the task, data requirements, latency, quality, and operational cost. Switching models calls for task-specific regression evaluation. The best choice may differ from one step of a workflow to the next.

### Embeddings, retrieval, and context

Retrieval-Augmented Generation (RAG) continued to be an important pattern for integrating AI with existing knowledge sources. The system retrieves relevant information, including private or frequently changing data, and makes it available to the model as context.

A reliable retrieval pipeline can use keyword search, vector search, or both. Document preparation, appropriate chunking, metadata and permission filtering, and potentially reranking all influence the result.

I would start with a simple retrieval baseline and evaluate the quality of the retrieved information separately from the generated answer. Add complexity when the evaluations demonstrate a benefit.

### Multimodal systems

From my visual computing perspective, one of the most exciting developments in 2026 was the combination of image understanding, generation, and editing with established image processing methods. Google’s [Nano Banana 3](https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/)&nbsp;<a class="ai-article-citation" href="#ai-engineering-ref-4" aria-label="Reference 4">[4]</a>, introduced on December 8, illustrated the progress towards more controllable image editing, including the ability to target individual objects.

Take the example of a generated product image. It may look highly realistic, yet its geometry or material could differ from the referenced product. A usable result may require a combination of reference imagery, segmentation, 3D data, generative models, postprocessing, and quality assessment.

This is where combining suitable methods in a controllable system becomes particularly valuable.

---

<h2 id="agentic-ai-engineering">3. AI workflows and Agentic AI Engineering</h2>

I also followed the development of more autonomous workflows with interest in 2026. I see Agentic AI Engineering as a specialization within AI Engineering. When a model can request actions, additional engineering questions arise about how to execute and control them reliably.

### From predefined workflows to the agent loop

In a predefined workflow, the application defines the possible execution paths. In an agentic workflow, a model can determine the next action based on the current state and intermediate results. These approaches can complement each other. Deterministic components provide structure and enforce explicit constraints, while an agent handles steps that require flexible decisions.

At a high level, the agent loop is straightforward. Observe the current state, determine the next step, execute an action when needed, check the result, and repeat until a stopping condition is met. Making that loop reliable requires explicit termination and recovery mechanisms.

<figure class="ai-article-figure">
  <a href="{{ '/assets/img/ai-engineering-2026/agent-loop.webp' | relative_url }}"><img src="{{ '/assets/img/ai-engineering-2026/agent-loop.webp' | relative_url }}" width="1440" height="760" alt="Sketch of a bounded agent loop with observation, decision, optional tool execution, result checking, and an application-controlled decision to continue, respond or stop." loading="lazy" decoding="async"></a>
  <figcaption><strong>Figure 4.</strong> A conceptual agent loop. The runtime controls execution, evaluates stop conditions, and handles completion or escalation. The final response should indicate what could be verified.</figcaption>
</figure>

I would set explicit boundaries from the outset – step, time, and cost limits, along with human approval for consequential operations. An agent should be able to return an incomplete result or escalate when it cannot fulfill its objective.

### Tools, retrieval, and memory

Once a model can request actions, the design of its tool interfaces becomes central. The surrounding application or a hosted service executes the requested operations. Clear tool descriptions, strict argument schemas, authorization, and error handling help make these interactions predictable. The [Model Context Protocol (MCP)](https://modelcontextprotocol.io/)&nbsp;<a class="ai-article-citation" href="#ai-engineering-ref-5" aria-label="Reference 5">[5]</a> offers a standardized way of connecting AI applications to tools and data sources, although a simple function or API remains appropriate in many situations.

Context and state matter just as much. Agentic retrieval extends conventional RAG by allowing an agent to refine queries or retrieve additional evidence based on previous results. Working memory retains information relevant to the current task, while persistent memory can make selected information available across sessions. The latter requires explicit decisions about what to store, update, or discard, including privacy and access constraints.

Imagine an agent assisting with a literature review. It could retrieve relevant papers, inspect the evidence, adjust a search query, and consolidate findings with source references. When evidence is insufficient, the answer should acknowledge those limitations.

### An incremental approach to Agentic AI Engineering

My approach would be to introduce agentic capabilities incrementally. The effectiveness of an agent depends on the reliability of the underlying components. Retrieval and persistent memory should be added according to the requirements of the task.

<figure class="ai-article-figure">
  <a href="{{ '/assets/img/ai-engineering-2026/agentic-engineering-roadmap.webp' | relative_url }}"><img src="{{ '/assets/img/ai-engineering-2026/agentic-engineering-roadmap.webp' | relative_url }}" width="1440" height="750" alt="Sketch showing seven complementary learning topics for agentic AI systems, from software foundations through model integration, tools, retrieval, orchestration, evaluation, and production." loading="lazy" decoding="async"></a>
  <figcaption><strong>Figure 5.</strong> A suggested learning path for agentic systems, adapted from <a href="https://pub.towardsai.net/how-to-become-an-agentic-ai-engineer-the-skills-to-learn-in-the-right-order-48de34202b9f">How to Become an Agentic AI Engineer</a> by Code&future&nbsp;<a class="ai-article-citation" href="#ai-engineering-ref-6" aria-label="Reference 6">[6]</a>. Evaluation and safety should be incorporated from the beginning and refined throughout.</figcaption>
</figure>

For a new application, I would start with a basic single-agent loop and a handful of tools. That keeps state, execution, feedback, and termination explicit. An orchestration framework can then reduce implementation effort in areas such as state management and workflow coordination. Multi-agent architectures can be useful where responsibilities need to be separated, while introducing coordination overhead, additional costs, and further failure modes.

Did the agent actually accomplish its task? Execution outcomes across representative tasks and repeated trials, together with step counts, cost, and latency, provide a more complete picture of system behavior. Tool selection can also be assessed where a particular tool is required. Traces help identify whether a failure originates in the model, retrieved context, tool execution, or orchestration. Equally important are least-privilege tool access and safeguards against prompt injection through external content.

Autonomy should be introduced where it demonstrates a measurable benefit over a simpler workflow.

---

<h2 id="production-ai-engineering">4. Production AI Engineering: from feasibility to reliability</h2>

A successful proof of concept shows that an approach can work under the conditions tested. Production readiness calls for evidence of reliability across representative use cases. That distinction was particularly relevant to me in 2026.

### Evaluation and testing

My background shaped how I approach evaluation. A meaningful experiment requires a clear objective, representative data, a baseline, and a reproducible procedure. The same principles apply to AI applications.

<figure class="ai-article-figure">
  <a href="{{ '/assets/img/ai-engineering-2026/evaluation-loop.webp' | relative_url }}"><img src="{{ '/assets/img/ai-engineering-2026/evaluation-loop.webp' | relative_url }}" width="1440" height="690" alt="Hand-drawn feedback loop for evaluating, diagnosing and improving an AI system." loading="lazy" decoding="async"></a>
  <figcaption><strong>Figure 6.</strong> Evaluations provide a feedback loop for systematic improvement and regression testing.</figcaption>
</figure>

In addition to conventional unit and integration tests, I recommend establishing task-specific evaluation datasets and measuring both individual components and end-to-end results.

What we measure depends on the application. For RAG, retrieval relevance, answer correctness, and the extent to which the answer is supported by the retrieved evidence are distinct evaluation criteria. For a multimodal pipeline, visual quality and fidelity to the provided references can be equally important. For a tool-enabled workflow, success criteria should include the outcome of the operation in the target system.

The evaluation strategy should combine deterministic checks, human assessments, and model-based evaluations where appropriate. I also recommend running regression evaluations when changing models, prompts, context sources, or workflow logic.

### Observability, reliability, and cost

One aspect that makes AI systems challenging to operate is that their behavior can change without a change in the application code. Model versions, external APIs, data sources, and user input all contribute to this variability.

That makes tracing, appropriate logging, and monitoring especially valuable. I would look at quality, latency, error rates, and inference costs together. I would also want to know how the system behaves when an external service becomes unavailable or a model produces an invalid result.

Timeouts, bounded retries, caching, fallback mechanisms, and versioned configurations help address these challenges. For operations with side effects, safe retries also require a way to prevent duplicate effects, such as idempotency keys. Tracing should respect data privacy by limiting what sensitive information is recorded.

### Security and governance

As AI systems interact with enterprise data and services, security needs to be considered from the start. Retrieved documents, model outputs, and tool responses should be treated as untrusted data. Access control, input and output validation, protection of sensitive information, and restrictions on consequential operations belong in the application and infrastructure.

An AI model can assist in making decisions. Permissions and system constraints should be enforced by components that can do so independently of model output.

---

<h2 id="technology-selection">5. Tools and technology selection</h2>

The ecosystem moved quickly in 2026. I find it useful to group tools by the kind of engineering problem they solve.

- **Software development:** Python, type-safe APIs, automated tests, Git, containers, and CI/CD. FastAPI, Pydantic, and pytest are useful examples within the Python ecosystem.
- **Model integration:** model APIs and SDKs for hosted inference. Hugging Face Transformers, PyTorch, and inference engines such as vLLM are relevant where more control over models and deployment is required.
- **Knowledge integration:** relational databases, vector search, and retrieval pipelines. PostgreSQL with pgvector can provide a pragmatic starting point.
- **Workflow orchestration:** explicit application logic or frameworks where stateful workflows and more complex coordination justify additional abstraction.
- **Evaluation and observability:** reproducible test datasets, evaluation pipelines, application telemetry, and tracing.

---

<h2 id="engineering-trade-offs">6. Engineering priorities and trade-offs</h2>

Here are a few areas where I think it pays to be deliberate.

- **Optimizing prompts in isolation:** a better prompt alone cannot reliably compensate for missing context, an inadequate model, or flawed system architecture.
- **Introducing complexity too early:** elaborate retrieval strategies or multiple agents are not inherently better than a simple, well-evaluated solution.
- **Training or fine-tuning by default:** adapting a model makes sense when there is a clearly identified need, appropriate data, and measurable improvement over simpler alternatives.
- **Chasing the latest tools:** a rapidly changing ecosystem makes fundamental engineering knowledge more durable than proficiency with individual frameworks.
- **Equating a demo with a production system:** the ability to produce an impressive result says little about reproducibility, integration, security, operational cost, or maintainability.

---

<h2 id="final-takeaway">Final takeaway</h2>

Looking back, I was fascinated by the pace of AI progress in 2026. The questions I kept coming back to were familiar engineering ones – how to design reliable systems, integrate components, manage complexity, and evaluate results against requirements.

I would continue to focus on those questions alongside advances in AI models. That perspective is equally important to me in education, where I see lasting value in combining software engineering fundamentals with a research-oriented approach to experimentation and evaluation.

---

<h2 id="ai-engineering-references">References</h2>

<ol class="ai-article-references">
  <li id="ai-engineering-ref-1">
    <span>[1]</span>
    <div>Sculley, D., Holt, G., Golovin, D., Davydov, E., Phillips, T., Ebner, D., Chaudhary, V., Young, M., Crespo, J.-F., Dennison, D.: <a href="https://papers.nips.cc/paper/2015/file/86df7dcfd896fcaf2674f757a2463eba-Paper.pdf">Hidden Technical Debt in Machine Learning Systems</a>. Advances in Neural Information Processing Systems 28, 2015.</div>
  </li>
  <li id="ai-engineering-ref-2">
    <span>[2]</span>
    <div>Rajasekaran, P.: <a href="https://www.anthropic.com/research/harness-design-long-running-apps">Harness design for long-running application development</a>. Anthropic, March 24, 2026.</div>
  </li>
  <li id="ai-engineering-ref-3">
    <span>[3]</span>
    <div>Lopopolo, R.: <a href="https://openai.com/index/harness-engineering/">Harness engineering: leveraging Codex in an agent-first world</a>. OpenAI, February 11, 2026.</div>
  </li>
  <li id="ai-engineering-ref-4">
    <span>[4]</span>
    <div>Alessio, B., Segaran, N.: <a href="https://blog.google/innovation-and-ai/models-and-research/gemini-models/nano-banana-3/">Nano Banana 3 brings precise creative control to your images</a>. Google, December 8, 2026.</div>
  </li>
  <li id="ai-engineering-ref-5">
    <span>[5]</span>
    <div>Model Context Protocol: <a href="https://modelcontextprotocol.io/">What is the Model Context Protocol (MCP)?</a>. Official documentation.</div>
  </li>
  <li id="ai-engineering-ref-6">
    <span>[6]</span>
    <div>Code&amp;future: <a href="https://pub.towardsai.net/how-to-become-an-agentic-ai-engineer-the-skills-to-learn-in-the-right-order-48de34202b9f">How to Become an Agentic AI Engineer: The Skills to Learn, in the Right Order</a>. Towards AI, October 16, 2026.</div>
  </li>
</ol>

</div>
