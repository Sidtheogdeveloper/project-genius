import { ProjectOutput, GenerateFormData, ValidateFormData, Domain } from '@/types/project';

const projectTemplates: Record<Domain, ProjectOutput[]> = {
  'Web': [{
    title: 'Smart Campus Navigation System with Indoor Positioning',
    problemStatement: 'Large educational campuses lack effective indoor navigation solutions. Students and visitors struggle to find classrooms, labs, and offices, especially during the first weeks of college or during events. Traditional maps are outdated and ineffective for multi-floor buildings.',
    proposedSolution: 'An AI-powered indoor navigation system using Bluetooth Low Energy (BLE) beacons and smartphone sensors for precise indoor positioning. The system provides turn-by-turn navigation, real-time location sharing, and smart suggestions based on class schedules. It includes a crowdsourced mapping feature for keeping floor plans updated.',
    techStack: {
      frontend: ['React', 'TypeScript', 'Tailwind CSS', 'PWA'],
      backend: ['Node.js', 'Express', 'WebSocket'],
      database: ['PostgreSQL', 'Redis'],
      aiModels: ['TensorFlow.js for position prediction'],
      apis: ['Web Bluetooth API', 'Geolocation API', 'Push Notifications']
    },
    coreFeatures: [
      'Real-time indoor positioning with 2-meter accuracy using BLE beacons',
      'Turn-by-turn AR navigation overlay using device camera',
      'Smart schedule integration that shows next class location',
      'Accessibility routing for wheelchair users',
      'Crowdsourced floor plan updates with admin verification',
      'Offline map caching for areas with poor connectivity',
      'Social features for location sharing with friends'
    ],
    innovation: 'Unlike existing solutions that rely solely on WiFi fingerprinting, this system combines BLE beacons with IMU sensor fusion and machine learning for superior accuracy. The crowdsourced mapping feature ensures maps stay current without manual surveying, and the AR navigation layer provides an intuitive experience similar to outdoor navigation apps.',
    feasibility: {
      time: 'Achievable in 3-4 months with a focused team. MVP can be ready in 6 weeks.',
      skill: 'Requires knowledge of React, Node.js, and basic understanding of sensor APIs. BLE concepts can be learned during development.',
      resource: 'BLE beacons cost ₹500-1000 each. A small campus section needs 10-15 beacons for demo. Cloud hosting under ₹1000/month.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 9,
      technicalDepth: 8,
      innovation: 8,
      presentationPotential: 9,
      overallImpression: 'Highly impressive project with real-world applicability. The combination of multiple technologies and clear problem-solution fit makes it stand out. Demo potential is excellent with visible AR navigation.'
    },
    improvements: [
      'Add emergency evacuation routing with crowd density awareness',
      'Implement gamification with campus exploration badges',
      'Create admin dashboard for beacon management and analytics',
      'Add integration with college ERP for automatic class schedule sync',
      'Implement voice-guided navigation for visually impaired users'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What is Bluetooth Low Energy and why use it over WiFi?', hint: 'BLE consumes less power, provides better range estimation, and works without internet connection.' },
        { question: 'How does trilateration work for positioning?', hint: 'Uses distance from 3+ known points to calculate position using signal strength.' },
        { question: 'What is a Progressive Web App?', hint: 'Web app that can work offline, be installed, and access device features.' },
        { question: 'Explain the role of WebSocket in your project.', hint: 'Real-time bidirectional communication for live location updates.' },
        { question: 'Why did you choose PostgreSQL over MongoDB?', hint: 'Geospatial queries, relational data for floor plans, and ACID compliance.' }
      ],
      intermediate: [
        { question: 'How do you handle BLE signal interference in crowded areas?', hint: 'Kalman filtering, weighted averaging, and machine learning correction.' },
        { question: 'Explain your path-finding algorithm choice.', hint: 'A* with custom heuristics for indoor environments and accessibility constraints.' },
        { question: 'How does the AR overlay stay aligned with the physical world?', hint: 'Device orientation sensors + visual markers for drift correction.' },
        { question: 'What caching strategy did you implement for offline use?', hint: 'Service workers with Cache-First for maps, Network-First for dynamic data.' },
        { question: 'How do you validate crowdsourced map updates?', hint: 'Multiple user confirmation + admin review + automatic anomaly detection.' }
      ],
      advanced: [
        { question: 'How would you scale this to a city-wide deployment?', hint: 'Federated architecture, edge computing, and partnership model with venue owners.' },
        { question: 'Discuss privacy concerns with indoor tracking and your mitigation strategies.', hint: 'On-device processing, data minimization, user consent, and anonymization.' },
        { question: 'How would you integrate this with smart building systems?', hint: 'IoT protocols, building management APIs, and real-time occupancy data.' }
      ]
    },
    extensions: {
      finalYear: 'Extend to a full smart campus platform with resource booking, attendance tracking, and energy management integration.',
      startup: 'B2B SaaS for malls, hospitals, and airports. Revenue through beacon hardware sales and monthly subscriptions.',
      research: 'Publish on sensor fusion algorithms for indoor positioning or privacy-preserving location services using federated learning.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Full-Stack Development', 'IoT Integration', 'Real-time Systems', 'Mobile Development', 'AR Implementation'],
      industryRelevance: 'Indoor navigation is a growing market with applications in retail, healthcare, and smart buildings. This project demonstrates practical IoT and mobile development skills highly valued by tech companies.',
      interviewTalkingPoints: ['Discuss BLE beacon calibration challenges', 'Explain sensor fusion techniques used', 'Describe real-time positioning algorithms', 'Share user testing insights'],
      resumeDescription: 'Developed an AI-powered indoor navigation system using BLE beacons and smartphone sensors, achieving 2-meter positioning accuracy with AR-based turn-by-turn guidance.'
    }
  }],
  'ML': [{
    title: 'Predictive Maintenance System for Industrial Equipment Using Edge AI',
    problemStatement: 'Manufacturing plants lose millions annually due to unexpected equipment failures. Traditional scheduled maintenance is either too frequent (costly) or too infrequent (risky). Real-time monitoring systems exist but require constant cloud connectivity and expert interpretation.',
    proposedSolution: 'An edge-based predictive maintenance system that analyzes vibration, temperature, and acoustic data from industrial equipment using lightweight ML models. The system predicts failures 48-72 hours in advance, allowing scheduled repairs during planned downtime. Edge deployment ensures low latency and works in facilities with limited connectivity.',
    techStack: {
      frontend: ['React', 'D3.js', 'Tailwind CSS'],
      backend: ['FastAPI', 'Python', 'MQTT'],
      database: ['TimescaleDB', 'InfluxDB'],
      aiModels: ['TensorFlow Lite', 'Scikit-learn', 'ONNX Runtime'],
      apis: ['REST API', 'WebSocket', 'Prometheus metrics']
    },
    coreFeatures: [
      'Real-time sensor data collection from vibration, temperature, and acoustic sensors',
      'Anomaly detection using autoencoder neural networks',
      'Remaining Useful Life (RUL) prediction for critical components',
      'Edge deployment with Raspberry Pi or Jetson Nano',
      'Dashboard with equipment health scores and maintenance calendar',
      'Alert system with SMS and email notifications',
      'Historical trend analysis and report generation'
    ],
    innovation: 'Unlike cloud-dependent solutions, this system runs inference on edge devices, enabling sub-100ms response times and operation in air-gapped facilities. The use of autoencoders allows detection of novel failure modes without extensive labeled training data. The system learns equipment-specific behavior rather than relying on generic models.',
    feasibility: {
      time: 'Core system achievable in 4 months. Initial prototype with simulated data in 6 weeks.',
      skill: 'Requires Python, ML fundamentals, and basic electronics for sensor integration.',
      resource: 'Raspberry Pi (₹4000), sensors (₹2000), development boards available in most labs.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 9,
      technicalDepth: 9,
      innovation: 8,
      presentationPotential: 8,
      overallImpression: 'Industry-relevant project with strong technical depth. The edge AI approach addresses real deployment challenges. Excellent for placement interviews in manufacturing and IoT companies.'
    },
    improvements: [
      'Add federated learning for multi-factory model improvement without data sharing',
      'Implement digital twin visualization for intuitive equipment monitoring',
      'Create mobile app for maintenance technician workflows',
      'Add spare parts inventory integration with automatic ordering',
      'Include cost-benefit analysis showing ROI of predictions'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What is predictive maintenance vs preventive maintenance?', hint: 'Predictive uses data to predict failures; preventive follows fixed schedules.' },
        { question: 'Why use autoencoders for anomaly detection?', hint: 'They learn normal patterns and flag deviations without needing labeled failure data.' },
        { question: 'What is MQTT and why is it used in IoT?', hint: 'Lightweight publish-subscribe protocol designed for constrained devices and unreliable networks.' },
        { question: 'Explain the difference between edge and cloud computing.', hint: 'Edge processes data locally for low latency; cloud provides scalable centralized processing.' },
        { question: 'What is TimescaleDB and why choose it?', hint: 'PostgreSQL extension optimized for time-series data with automatic partitioning.' }
      ],
      intermediate: [
        { question: 'How do you handle sensor data drift over time?', hint: 'Periodic recalibration, adaptive thresholds, and online learning techniques.' },
        { question: 'Explain your feature engineering approach for vibration data.', hint: 'FFT for frequency domain, statistical features, and wavelet transforms.' },
        { question: 'How do you evaluate prediction accuracy when failures are rare?', hint: 'Precision-recall, F1-score, and time-to-failure metrics rather than accuracy.' },
        { question: 'What model quantization techniques did you use for edge deployment?', hint: 'Post-training quantization to INT8, pruning, and TensorFlow Lite optimization.' },
        { question: 'How do you ensure data synchronization between edge and cloud?', hint: 'Store-and-forward with conflict resolution, eventual consistency model.' }
      ],
      advanced: [
        { question: 'How would you implement transfer learning across different machine types?', hint: 'Domain adaptation techniques, shared feature extractors with machine-specific heads.' },
        { question: 'Discuss the trade-offs between false positives and false negatives in your system.', hint: 'Business cost analysis, adjustable thresholds, and tiered alert levels.' },
        { question: 'How would you integrate this with a manufacturing execution system?', hint: 'OPC-UA protocol, work order automation, and production scheduling optimization.' }
      ]
    },
    extensions: {
      finalYear: 'Add computer vision for visual inspection and integrate with enterprise asset management systems.',
      startup: 'PdM-as-a-Service for SME manufacturers who cannot afford dedicated data science teams.',
      research: 'Novel architectures for resource-constrained anomaly detection or explainable AI for maintenance decisions.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Machine Learning', 'Edge Computing', 'Time-Series Analysis', 'IoT Systems', 'Python Development'],
      industryRelevance: 'Predictive maintenance is a $10B+ market. Manufacturing and industrial companies actively seek engineers with ML and IoT skills for Industry 4.0 initiatives.',
      interviewTalkingPoints: ['Explain autoencoder architecture choices', 'Discuss edge deployment optimizations', 'Describe sensor data preprocessing pipeline', 'Share model accuracy metrics'],
      resumeDescription: 'Built an edge-based predictive maintenance system using TensorFlow Lite, achieving 48-72 hour failure prediction with sub-100ms inference on Raspberry Pi.'
    }
  }],
  'AI': [{
    title: 'Context-Aware AI Study Companion with Personalized Learning Paths',
    problemStatement: 'Students often struggle with self-study due to lack of personalized guidance, difficulty in understanding complex topics, and inability to identify knowledge gaps. Generic learning resources do not adapt to individual learning styles or pace.',
    proposedSolution: 'An AI-powered study companion that creates personalized learning paths based on student performance, learning style, and goals. It uses NLP to answer questions contextually, generates practice problems at appropriate difficulty levels, and provides explanations adapted to the student understanding level.',
    techStack: {
      frontend: ['Next.js', 'TypeScript', 'Framer Motion'],
      backend: ['Python', 'FastAPI', 'LangChain'],
      database: ['PostgreSQL', 'Pinecone Vector DB'],
      aiModels: ['GPT-4 API', 'Sentence Transformers', 'Custom fine-tuned models'],
      apis: ['OpenAI API', 'Whisper for voice input', 'Text-to-Speech']
    },
    coreFeatures: [
      'Adaptive question answering that adjusts explanation complexity',
      'Knowledge graph construction from study materials',
      'Spaced repetition system with AI-optimized intervals',
      'Practice problem generation with step-by-step solutions',
      'Voice-based interaction for hands-free studying',
      'Progress analytics with concept mastery visualization',
      'Study group features with collaborative Q&A'
    ],
    innovation: 'Unlike ChatGPT wrappers, this system builds a knowledge graph from the student syllabus and tracks concept dependencies. It identifies prerequisite gaps when students struggle and provides targeted remediation. The Socratic mode asks guiding questions rather than giving direct answers to promote deeper learning.',
    feasibility: {
      time: 'MVP in 2 months using existing LLM APIs. Full system with fine-tuning in 4 months.',
      skill: 'Requires NLP fundamentals, API integration, and understanding of educational theory.',
      resource: 'OpenAI API costs ~₹5000/month for development. Vector DB free tier sufficient for MVP.',
      riskLevel: 'Low'
    },
    evaluation: {
      problemRelevance: 9,
      technicalDepth: 7,
      innovation: 8,
      presentationPotential: 9,
      overallImpression: 'Highly relevant project addressing universal student needs. The personalization aspects differentiate it from basic ChatGPT interfaces. Excellent demo potential with live Q&A capabilities.'
    },
    improvements: [
      'Add AR features for visualizing complex 3D concepts in STEM subjects',
      'Implement peer tutoring marketplace connecting students',
      'Create plugin system for subject-specific tools like equation solvers',
      'Add parent dashboard for tracking progress of younger students',
      'Integrate with college LMS for automatic syllabus import'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What is a knowledge graph and how does it help learning?', hint: 'Graph of concepts and relationships that shows dependencies and connections.' },
        { question: 'Explain how spaced repetition improves memory retention.', hint: 'Reviews at increasing intervals just before forgetting, optimizing long-term memory.' },
        { question: 'What is RAG and why is it important for your project?', hint: 'Retrieval Augmented Generation - grounds AI responses in actual study material.' },
        { question: 'How do you handle hallucinations from the LLM?', hint: 'Source verification, confidence scores, and user feedback mechanisms.' },
        { question: 'What are embeddings and how are they used for similarity search?', hint: 'Vector representations of text enabling semantic similarity comparison.' }
      ],
      intermediate: [
        { question: 'How do you assess student learning style automatically?', hint: 'Analysis of interaction patterns, response preferences, and performance correlation.' },
        { question: 'Explain your prompt engineering approach for adaptive explanations.', hint: 'Dynamic prompts based on student level, previous interactions, and concept difficulty.' },
        { question: 'How do you generate practice problems at the right difficulty?', hint: 'Difficulty estimation from concept graph + student mastery + generation with constraints.' },
        { question: 'What metrics do you use to measure learning effectiveness?', hint: 'Knowledge retention, time to mastery, concept dependency completion, and engagement.' },
        { question: 'How do you handle multi-modal inputs like diagrams in questions?', hint: 'Vision models for image understanding + OCR + specialized diagram interpretation.' }
      ],
      advanced: [
        { question: 'How would you fine-tune a model for a specific academic domain?', hint: 'Curriculum of domain texts, synthetic Q&A pairs, and human feedback loop.' },
        { question: 'Discuss privacy concerns with AI tutoring and your approach.', hint: 'Data minimization, on-device processing options, and clear consent mechanisms.' },
        { question: 'How would you evaluate if the AI actually improves learning outcomes?', hint: 'A/B testing, longitudinal studies, and comparison with control groups.' }
      ]
    },
    extensions: {
      finalYear: 'Add collaborative features, integrate with college examination systems, and build subject-specific modules.',
      startup: 'EdTech platform targeting competitive exam preparation market in India with subscription model.',
      research: 'Adaptive learning algorithms, AI tutoring effectiveness studies, or knowledge tracing models.'
    },
    portfolioValue: {
      skillsDemonstrated: ['LLM Integration', 'NLP', 'Full-Stack Development', 'Vector Databases', 'Prompt Engineering'],
      industryRelevance: 'AI/LLM integration is the most sought-after skill in 2024. EdTech companies and enterprises are actively building AI-powered learning and support systems.',
      interviewTalkingPoints: ['Explain RAG implementation details', 'Discuss prompt engineering strategies', 'Describe knowledge graph construction', 'Share user engagement metrics'],
      resumeDescription: 'Created an AI study companion using GPT-4 and RAG architecture, featuring personalized learning paths and adaptive question answering with 90% user satisfaction.'
    }
  }],
  'DBMS': [{
    title: 'Distributed Event Sourcing Platform for Microservices',
    problemStatement: 'Microservice architectures struggle with data consistency across services. Traditional distributed transactions are slow and complex. Event-driven systems lack proper tooling for debugging, replay, and schema evolution. Students learn individual concepts but rarely see production-grade implementations.',
    proposedSolution: 'A complete event sourcing platform that captures all state changes as immutable events. It provides event storage with guaranteed ordering, projection engines for read models, and developer tools for debugging and time-travel. The platform handles schema evolution and supports both eventual and strong consistency patterns.',
    techStack: {
      frontend: ['React', 'TypeScript', 'TanStack Query'],
      backend: ['Go', 'gRPC', 'Apache Kafka'],
      database: ['PostgreSQL', 'EventStoreDB', 'Redis'],
      aiModels: [],
      apis: ['GraphQL', 'REST', 'WebSocket']
    },
    coreFeatures: [
      'Append-only event store with exactly-once delivery guarantees',
      'Projection engine supporting multiple read model databases',
      'Schema registry with backward/forward compatibility checking',
      'Time-travel debugging to replay system state at any point',
      'Visual event flow tracing for distributed debugging',
      'Snapshot optimization for fast aggregate rebuilding',
      'Multi-tenant support with event isolation'
    ],
    innovation: 'Unlike basic Kafka setups, this platform provides complete event sourcing semantics including aggregate consistency, optimistic concurrency, and automatic snapshotting. The time-travel debugger allows developers to reconstruct exact system state during production issues, a feature missing from most event stores.',
    feasibility: {
      time: 'Core event store in 2 months. Full platform with tooling in 5 months.',
      skill: 'Requires strong understanding of distributed systems, databases, and Go/Java.',
      resource: 'Can run on single machine for development. Kafka available via Confluent free tier.',
      riskLevel: 'High'
    },
    evaluation: {
      problemRelevance: 8,
      technicalDepth: 10,
      innovation: 7,
      presentationPotential: 7,
      overallImpression: 'Highly technical project demonstrating deep systems knowledge. Excellent for students targeting backend/infrastructure roles. May need simplified demo for non-technical evaluators.'
    },
    improvements: [
      'Add managed cloud offering with automatic scaling',
      'Implement saga orchestration for complex workflows',
      'Create migration tools from legacy CRUD systems',
      'Add cost analyzer for event storage optimization',
      'Build integration with popular frameworks like Spring and NestJS'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What is event sourcing and how does it differ from CRUD?', hint: 'Stores events instead of current state; enables full audit trail and time travel.' },
        { question: 'Explain eventual consistency and when it is acceptable.', hint: 'Updates propagate over time; suitable when immediate consistency is not business-critical.' },
        { question: 'What is Apache Kafka and why use it for events?', hint: 'Distributed log with high throughput, durability, and consumer groups.' },
        { question: 'What are projections in event sourcing?', hint: 'Read models built by replaying events, optimized for specific query patterns.' },
        { question: 'Explain the difference between events and commands.', hint: 'Commands are requests that may fail; events are facts that happened.' }
      ],
      intermediate: [
        { question: 'How do you handle event schema evolution without breaking consumers?', hint: 'Schema registry, versioning, upcasting old events, and compatibility rules.' },
        { question: 'Explain optimistic concurrency in event sourcing.', hint: 'Check expected version before append; retry on conflict with latest state.' },
        { question: 'How do snapshots improve performance?', hint: 'Store aggregate state periodically; load snapshot + replay only recent events.' },
        { question: 'What is the outbox pattern and why is it needed?', hint: 'Ensures database write and event publish happen atomically via transactional outbox.' },
        { question: 'How do you implement exactly-once processing?', hint: 'Idempotent consumers with deduplication using event IDs.' }
      ],
      advanced: [
        { question: 'How would you implement distributed transactions across event-sourced services?', hint: 'Sagas with compensating actions, or choreography with eventual consistency.' },
        { question: 'Discuss trade-offs between event sourcing and traditional CRUD for different use cases.', hint: 'ES excels for audit, temporal queries; CRUD simpler for basic operations.' },
        { question: 'How would you handle backpressure in the event processing pipeline?', hint: 'Consumer rate limiting, dead letter queues, and circuit breakers.' }
      ]
    },
    extensions: {
      finalYear: 'Build a complete e-commerce or banking system demonstrating all patterns in production-like environment.',
      startup: 'Developer tools company providing event sourcing platform as managed service.',
      research: 'Consistency models in event-driven systems or automated schema evolution algorithms.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Distributed Systems', 'Event-Driven Architecture', 'Go Programming', 'Kafka', 'System Design'],
      industryRelevance: 'Event sourcing and microservices are standard patterns at scale-ups and enterprises. This project demonstrates senior-level system design thinking.',
      interviewTalkingPoints: ['Explain event sourcing vs traditional CRUD', 'Discuss consistency guarantees', 'Describe schema evolution strategy', 'Share performance benchmarks'],
      resumeDescription: 'Designed and implemented a distributed event sourcing platform with guaranteed ordering, time-travel debugging, and multi-database projections using Go and Kafka.'
    }
  }],
  'Cybersecurity': [{
    title: 'AI-Powered Phishing Detection Browser Extension',
    problemStatement: 'Phishing attacks cause billions in losses annually. Traditional blocklists are reactive and cannot detect zero-day phishing sites. Users lack technical knowledge to identify sophisticated phishing attempts that use SSL certificates and similar-looking domains.',
    proposedSolution: 'A browser extension that uses machine learning to analyze web pages in real-time for phishing indicators. It examines visual similarity to known brands, URL patterns, SSL certificate anomalies, and page behavior. The system provides instant risk scores and educational explanations to help users make informed decisions.',
    techStack: {
      frontend: ['JavaScript', 'Chrome Extension APIs', 'React'],
      backend: ['Python', 'FastAPI', 'Celery'],
      database: ['PostgreSQL', 'Redis'],
      aiModels: ['PyTorch', 'Transformers', 'OpenCV'],
      apis: ['VirusTotal API', 'Certificate Transparency logs', 'Screenshot comparison']
    },
    coreFeatures: [
      'Real-time URL analysis using character-level neural networks',
      'Visual similarity detection comparing page screenshots to brand assets',
      'SSL certificate chain verification and age analysis',
      'Form submission interception for credential entry warnings',
      'User education popups explaining specific phishing indicators',
      'Community reporting with reputation scoring',
      'Enterprise dashboard for organization-wide threat visibility'
    ],
    innovation: 'Combines multiple detection techniques that individually have weaknesses but together provide robust protection. The visual similarity approach catches brand impersonation even when URLs are completely different. Educational explanations transform each warning into a learning opportunity, building user security awareness over time.',
    feasibility: {
      time: 'Basic extension in 6 weeks. Full ML pipeline in 3 months.',
      skill: 'Requires JavaScript, basic ML, and understanding of web security concepts.',
      resource: 'Free browser extension publishing. Cloud costs minimal for lightweight API.',
      riskLevel: 'Low'
    },
    evaluation: {
      problemRelevance: 10,
      technicalDepth: 8,
      innovation: 8,
      presentationPotential: 9,
      overallImpression: 'Addresses a critical security problem with practical solution. The combination of ML and user education is compelling. Excellent demo potential showing live detection of sample phishing sites.'
    },
    improvements: [
      'Add mobile browser support for in-app browser protection',
      'Implement password manager integration to prevent credential reuse',
      'Create gamified security training based on real threat patterns',
      'Add enterprise SSO integration for corporate deployment',
      'Build threat intelligence sharing network between installations'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What are common indicators of phishing websites?', hint: 'Suspicious URLs, urgent language, form requests, certificate issues, visual impersonation.' },
        { question: 'How do you access page content from a browser extension?', hint: 'Content scripts run in page context; background scripts handle extension logic.' },
        { question: 'What is homograph attack in phishing?', hint: 'Using similar-looking Unicode characters to create deceptive domain names.' },
        { question: 'Explain the role of SSL certificates in security.', hint: 'Encrypt traffic and verify domain ownership, but do not guarantee legitimacy.' },
        { question: 'What is the difference between blacklist and heuristic detection?', hint: 'Blacklist matches known threats; heuristics detect patterns in unknown threats.' }
      ],
      intermediate: [
        { question: 'How do you train a model when phishing sites are short-lived?', hint: 'Rapid data collection, synthetic generation, and transfer learning from similar domains.' },
        { question: 'Explain your visual similarity algorithm for brand detection.', hint: 'Feature extraction with CNN, perceptual hashing, and structural similarity index.' },
        { question: 'How do you minimize false positives that annoy users?', hint: 'Confidence thresholds, user feedback loop, and whitelist for known legitimate sites.' },
        { question: 'What privacy concerns exist with URL monitoring?', hint: 'Local processing preference, opt-in analytics, no PII in transmitted data.' },
        { question: 'How do you handle obfuscated JavaScript used to hide phishing behavior?', hint: 'Dynamic analysis, behavior monitoring, and deobfuscation techniques.' }
      ],
      advanced: [
        { question: 'How would you detect adversarial attacks designed to evade your ML model?', hint: 'Ensemble methods, adversarial training, and anomaly detection on inputs.' },
        { question: 'Discuss the ethics of blocking legitimate sites due to false positives.', hint: 'User override options, appeal process, and transparency in blocking reasons.' },
        { question: 'How would you scale this to protect an enterprise with thousands of users?', hint: 'Centralized policy management, shared threat intelligence, and aggregate analytics.' }
      ]
    },
    extensions: {
      finalYear: 'Extend to full endpoint protection including malware detection and data loss prevention.',
      startup: 'B2B security product for SMEs, or consumer freemium model with premium features.',
      research: 'Adversarial robustness in phishing detection or user behavior analysis in security decisions.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Cybersecurity', 'Machine Learning', 'Browser Extension Development', 'Computer Vision', 'Threat Analysis'],
      industryRelevance: 'Cybersecurity is a critical field with massive talent shortage. Security-focused ML skills are highly valued by security companies and enterprise security teams.',
      interviewTalkingPoints: ['Explain ML model architecture for URL analysis', 'Discuss false positive reduction strategies', 'Describe visual similarity algorithms', 'Share detection accuracy metrics'],
      resumeDescription: 'Developed an AI-powered browser extension for real-time phishing detection using neural networks and visual similarity analysis, achieving 97% detection rate with <1% false positives.'
    }
  }],
  'IoT': [{
    title: 'Smart Agriculture Monitoring System with Crop Disease Detection',
    problemStatement: 'Indian farmers lose 15-25% of crops annually to diseases and pest attacks. By the time visible symptoms appear, significant damage has occurred. Small farmers cannot afford agricultural experts for regular field visits, and generic advice does not account for local conditions.',
    proposedSolution: 'An IoT-based field monitoring system with camera-equipped sensor nodes that detect crop diseases in early stages. It combines environmental sensors, computer vision for leaf analysis, and location-specific ML models to provide actionable treatment recommendations. The system works offline and communicates via SMS for areas with limited connectivity.',
    techStack: {
      frontend: ['React Native', 'TypeScript'],
      backend: ['Python', 'FastAPI', 'Celery'],
      database: ['PostgreSQL', 'TimescaleDB'],
      aiModels: ['TensorFlow Lite', 'YOLOv8', 'Edge Impulse'],
      apis: ['Twilio SMS', 'Weather API', 'Government agriculture APIs']
    },
    coreFeatures: [
      'Low-cost sensor nodes measuring soil moisture, temperature, and humidity',
      'Camera module for periodic crop photography with edge ML inference',
      'Disease detection using custom-trained models for regional crops',
      'SMS-based alerts and recommendations for feature phone users',
      'Solar-powered operation for remote field deployment',
      'Integration with government subsidy and market price information',
      'Community knowledge sharing between nearby farmers'
    ],
    innovation: 'Unlike generic plant disease apps, this system uses continuous monitoring to detect problems earlier and correlates environmental conditions with disease onset. The edge processing enables operation in connectivity-poor areas, and regional model training accounts for local crop varieties and climate conditions.',
    feasibility: {
      time: 'Prototype in 3 months. Field-ready system in 6 months.',
      skill: 'Requires embedded systems basics, ML, and mobile development.',
      resource: 'Sensor kit ₹3000, ESP32-CAM ₹500. Solar panel ₹1500. Can partner with agriculture colleges.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 10,
      technicalDepth: 8,
      innovation: 8,
      presentationPotential: 9,
      overallImpression: 'High-impact project addressing critical need in Indian agriculture. Combines IoT, ML, and mobile effectively. Excellent for hackathons with social impact themes and government innovation challenges.'
    },
    improvements: [
      'Add drone integration for large field aerial monitoring',
      'Implement marketplace for connecting farmers with buyers',
      'Create insurance claim automation with documented evidence',
      'Add weather prediction integration for preventive advisories',
      'Build multi-language voice interface for accessibility'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What sensors are essential for agriculture monitoring?', hint: 'Soil moisture, temperature, humidity, light intensity, and pH for comprehensive monitoring.' },
        { question: 'Why use ESP32 for IoT projects?', hint: 'Built-in WiFi/Bluetooth, low cost, low power, and extensive community support.' },
        { question: 'How does transfer learning help in crop disease detection?', hint: 'Pre-trained image models adapted to specific crops with smaller datasets.' },
        { question: 'What is edge computing and why is it important here?', hint: 'Processing on device reduces latency and enables offline operation in remote areas.' },
        { question: 'Explain the MQTT protocol and its advantages for IoT.', hint: 'Lightweight pub-sub protocol designed for constrained devices and unreliable networks.' }
      ],
      intermediate: [
        { question: 'How do you handle varying lighting conditions for consistent image analysis?', hint: 'Image normalization, controlled lighting enclosure, or time-of-day scheduling.' },
        { question: 'Explain your approach for training region-specific disease models.', hint: 'Data collection from local farms, augmentation, and validation with agricultural experts.' },
        { question: 'How do you optimize ML models for microcontroller deployment?', hint: 'Quantization, pruning, model architecture search, and TensorFlow Lite Micro.' },
        { question: 'What power management strategies extend solar battery life?', hint: 'Sleep modes, scheduled wake-ups, and adaptive sampling based on conditions.' },
        { question: 'How do you ensure data reliability with intermittent connectivity?', hint: 'Local storage, automatic sync when connected, and SMS fallback.' }
      ],
      advanced: [
        { question: 'How would you implement federated learning across multiple farms?', hint: 'On-device training with aggregated model updates, preserving data privacy.' },
        { question: 'Discuss the challenges of deploying ML in agricultural environments.', hint: 'Environmental damage, power constraints, model drift, and user training.' },
        { question: 'How would you integrate this with precision agriculture and automated irrigation?', hint: 'Control loop for irrigation, integration with tractor GPS, and variable rate application.' }
      ]
    },
    extensions: {
      finalYear: 'Complete smart farm management system with crop planning, resource optimization, and yield prediction.',
      startup: 'AgriTech company providing monitoring-as-a-service to farmer producer organizations.',
      research: 'Early disease detection algorithms, or sustainable agriculture practices informed by sensor data.'
    },
    portfolioValue: {
      skillsDemonstrated: ['IoT Development', 'Computer Vision', 'Edge ML', 'Mobile Development', 'Hardware Integration'],
      industryRelevance: 'AgriTech is a rapidly growing sector with government support. IoT and CV skills are essential for smart agriculture and environmental monitoring companies.',
      interviewTalkingPoints: ['Explain edge ML optimization techniques', 'Discuss sensor calibration challenges', 'Describe offline-first architecture', 'Share field testing results'],
      resumeDescription: 'Built an IoT-based crop disease detection system using TensorFlow Lite and ESP32, enabling early detection with SMS alerts for farmers in low-connectivity areas.'
    }
  }],
  'CN': [{
    title: 'Software-Defined Network Simulator for Educational Labs',
    problemStatement: 'Networking courses struggle to provide hands-on experience because hardware is expensive and limited. Existing simulators like Packet Tracer are closed-source and do not support modern SDN concepts. Students graduate without practical experience in network configuration and troubleshooting.',
    proposedSolution: 'A web-based network simulator that runs entirely in the browser, allowing students to design, configure, and troubleshoot virtual networks. It supports traditional protocols and modern SDN concepts with OpenFlow compatibility. The system includes guided labs, automatic grading, and visual packet tracing.',
    techStack: {
      frontend: ['React', 'TypeScript', 'WebGL', 'D3.js'],
      backend: ['Node.js', 'WebSocket', 'Docker'],
      database: ['PostgreSQL', 'Redis'],
      aiModels: [],
      apis: ['WebRTC for peer simulation', 'GitHub API for lab sharing']
    },
    coreFeatures: [
      'Drag-and-drop network topology builder with routers, switches, and hosts',
      'Protocol simulation including TCP/IP, DHCP, DNS, and routing protocols',
      'OpenFlow controller integration for SDN experimentation',
      'Real-time packet visualization showing protocol headers and flow',
      'Pre-built lab exercises with automatic grading',
      'Collaborative mode for team troubleshooting exercises',
      'Export configurations to real hardware commands'
    ],
    innovation: 'Unlike Packet Tracer, this runs entirely in browser without installation, supports modern SDN concepts, and includes visual debugging tools that show packet internals at each hop. The automatic grading system checks both configuration correctness and actual packet flow behavior.',
    feasibility: {
      time: 'Basic simulator in 3 months. Full lab system in 6 months.',
      skill: 'Requires deep networking knowledge and web development skills.',
      resource: 'Fully browser-based, no infrastructure cost for simulation.',
      riskLevel: 'High'
    },
    evaluation: {
      problemRelevance: 8,
      technicalDepth: 9,
      innovation: 8,
      presentationPotential: 9,
      overallImpression: 'Impressive educational tool addressing real gap in networking education. The SDN focus makes it modern and relevant. Excellent demo with live network creation and packet visualization.'
    },
    improvements: [
      'Add integration with cloud providers for real network deployment',
      'Implement multiplayer network security attack/defense scenarios',
      'Create certification track with progressive skill badges',
      'Add support for wireless and mobile network simulation',
      'Build LMS integration for course management'
    ],
    vivaQuestions: {
      basic: [
        { question: 'Explain the OSI model and its layers.', hint: 'Seven layers from physical to application; each handles specific networking functions.' },
        { question: 'What is the difference between a router and a switch?', hint: 'Routers work at L3 with IP addresses; switches work at L2 with MAC addresses.' },
        { question: 'How does DHCP work?', hint: 'Discover, Offer, Request, Acknowledge - client broadcasts to get IP from server.' },
        { question: 'What is Software-Defined Networking?', hint: 'Separates control plane from data plane; centralized programmable network management.' },
        { question: 'Explain how WebSocket enables real-time simulation.', hint: 'Persistent bidirectional connection for continuous state updates without polling.' }
      ],
      intermediate: [
        { question: 'How do you simulate packet delay and loss in the browser?', hint: 'Event-driven simulation with configurable timing and probability-based drops.' },
        { question: 'Explain your implementation of the spanning tree protocol.', hint: 'Simulate BPDU exchange, root election, and port state transitions.' },
        { question: 'How do you handle concurrent updates in collaborative mode?', hint: 'Operational transformation or CRDT for conflict-free real-time editing.' },
        { question: 'What is OpenFlow and how did you implement controller integration?', hint: 'Protocol for SDN controllers to program switches; simulated flow table matching.' },
        { question: 'How do you visualize packets in real-time without performance issues?', hint: 'Virtual scrolling, aggregation for high-frequency events, and WebGL rendering.' }
      ],
      advanced: [
        { question: 'How would you extend this to simulate QoS and traffic shaping?', hint: 'Queue simulation, priority scheduling algorithms, and bandwidth allocation.' },
        { question: 'Discuss accuracy trade-offs between simulation speed and realism.', hint: 'Discrete event simulation granularity vs real-time processing constraints.' },
        { question: 'How would you validate that your simulation matches real network behavior?', hint: 'Comparison with physical lab results, protocol compliance testing, and expert review.' }
      ]
    },
    extensions: {
      finalYear: 'Add network security simulation with attack scenarios and defense mechanisms.',
      startup: 'EdTech platform for networking certification preparation and corporate training.',
      research: 'Novel visualization techniques for network education or simulation fidelity analysis.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Network Programming', 'WebAssembly', 'Protocol Implementation', 'Educational Software', 'Visualization'],
      industryRelevance: 'Networking skills are foundational for cloud and infrastructure roles. SDN expertise is valued by cloud providers and network equipment companies.',
      interviewTalkingPoints: ['Explain protocol simulation approach', 'Discuss WebAssembly performance optimization', 'Describe packet visualization techniques', 'Share student feedback results'],
      resumeDescription: 'Created a browser-based SDN simulator supporting OpenFlow and traditional protocols, enabling hands-on networking education with visual packet tracing.'
    }
  }],
  'OS': [{
    title: 'Visual Operating System Kernel Simulator with Real-Time Debugging',
    problemStatement: 'Operating system concepts like process scheduling, memory management, and synchronization are abstract and difficult to visualize. Students memorize algorithms without understanding their real behavior. Existing simulators are outdated and do not show the interplay between different OS components.',
    proposedSolution: 'An interactive OS kernel simulator that visualizes CPU scheduling, memory allocation, and process synchronization in real-time. Students can write simple programs that run on the simulated kernel and observe exactly how the OS manages resources. The system includes scenario-based challenges and comparative analysis tools.',
    techStack: {
      frontend: ['React', 'TypeScript', 'Framer Motion', 'D3.js'],
      backend: ['Rust', 'WebAssembly'],
      database: ['IndexedDB'],
      aiModels: [],
      apis: ['Monaco Editor API']
    },
    coreFeatures: [
      'Visual CPU scheduler showing process state transitions and queue management',
      'Memory visualizer displaying paging, segmentation, and allocation strategies',
      'Semaphore and mutex visualization for synchronization understanding',
      'Mini programming language for writing test programs',
      'Side-by-side algorithm comparison (FCFS vs SJF vs Round Robin)',
      'Deadlock detection with visual resource allocation graph',
      'Step-through debugger for kernel operations'
    ],
    innovation: 'Unlike static diagrams in textbooks, this shows continuous real-time animation of kernel behavior with actual program execution. The comparative analysis feature helps students understand algorithm trade-offs intuitively. The mini programming environment makes abstract concepts tangible.',
    feasibility: {
      time: 'Core simulator in 2 months. Complete educational package in 4 months.',
      skill: 'Requires deep OS knowledge and strong frontend skills.',
      resource: 'Fully client-side, no hosting costs. WebAssembly for performance.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 8,
      technicalDepth: 9,
      innovation: 8,
      presentationPotential: 10,
      overallImpression: 'Highly visual and engaging educational tool. Perfect for demonstrating OS concepts to any audience. The real-time visualization creates immediate understanding of abstract concepts.'
    },
    improvements: [
      'Add file system simulation with visual directory structure',
      'Implement I/O scheduling and device driver simulation',
      'Create multiplayer mode for distributed OS concepts',
      'Add embedded systems constraints for resource-limited scenarios',
      'Build assessment module with auto-generated exam questions'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What are the main responsibilities of an operating system kernel?', hint: 'Process management, memory management, I/O handling, and security enforcement.' },
        { question: 'Explain the difference between preemptive and non-preemptive scheduling.', hint: 'Preemptive can interrupt running processes; non-preemptive waits for voluntary release.' },
        { question: 'What is virtual memory and why is it useful?', hint: 'Abstraction providing isolated address spaces and enables using disk as extended memory.' },
        { question: 'Explain the producer-consumer problem.', hint: 'Classic synchronization problem with shared buffer, producers adding, consumers removing.' },
        { question: 'Why use Rust and WebAssembly for this project?', hint: 'Rust for memory safety in systems code; WASM for near-native browser performance.' }
      ],
      intermediate: [
        { question: 'How do you simulate context switching in your visualizer?', hint: 'Save process state, update visualization, load new process state with animated transition.' },
        { question: 'Explain your implementation of the buddy system for memory allocation.', hint: 'Power-of-two blocks, split on allocation, merge on deallocation, binary tree tracking.' },
        { question: 'How do you detect deadlocks in real-time?', hint: 'Resource allocation graph with cycle detection using DFS or Bankers algorithm check.' },
        { question: 'What is the difference between internal and external fragmentation?', hint: 'Internal: wasted space within allocated blocks. External: unusable gaps between blocks.' },
        { question: 'How do you handle time synchronization in browser-based simulation?', hint: 'RequestAnimationFrame with delta timing, configurable simulation speed multiplier.' }
      ],
      advanced: [
        { question: 'How would you extend this to simulate multi-core scheduling?', hint: 'Per-CPU queues, load balancing algorithms, and cache affinity considerations.' },
        { question: 'Discuss the trade-offs between simulation accuracy and educational clarity.', hint: 'Abstract away low-level details while maintaining conceptual correctness.' },
        { question: 'How would you implement priority inversion and its solutions?', hint: 'Simulate priority inheritance or ceiling protocol when higher priority blocked.' }
      ]
    },
    extensions: {
      finalYear: 'Implement a minimal real kernel running in QEMU with the same visualization interface.',
      startup: 'EdTech product for computer science education with institutional licensing.',
      research: 'Novel visualization techniques for systems education or learning effectiveness studies.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Systems Programming', 'Rust/WebAssembly', 'OS Internals', 'Visualization', 'Educational Software'],
      industryRelevance: 'Deep OS knowledge is essential for systems engineering roles at tech giants. Rust and WebAssembly skills are increasingly in demand.',
      interviewTalkingPoints: ['Explain scheduling algorithm implementations', 'Discuss memory management visualization', 'Describe WebAssembly integration approach', 'Share comparative analysis results'],
      resumeDescription: 'Developed an interactive OS kernel simulator in Rust/WebAssembly, visualizing CPU scheduling, memory management, and synchronization for computer science education.'
    }
  }],
  'AR/VR': [{
    title: 'AR-Based Interactive Chemistry Lab with Safety Training',
    problemStatement: 'Chemistry lab accidents cause injuries every year in educational institutions. Access to physical labs is limited, and experiments with dangerous chemicals are often skipped. Virtual labs exist but lack the immersive quality needed for effective learning.',
    proposedSolution: 'An augmented reality chemistry lab that overlays virtual experiments onto physical workspace. Students interact with virtual chemicals and equipment using hand tracking while learning proper safety protocols. The system simulates realistic chemical reactions and shows molecular-level visualizations of what happens during reactions.',
    techStack: {
      frontend: ['Unity', 'C#', 'AR Foundation'],
      backend: ['Node.js', 'Express'],
      database: ['MongoDB'],
      aiModels: ['Custom physics simulation'],
      apis: ['ARCore/ARKit', 'Hand tracking SDK']
    },
    coreFeatures: [
      'Marker-based tracking for stable virtual lab equipment placement',
      'Hand gesture recognition for natural interaction with virtual objects',
      'Realistic chemical reaction simulations with color, gas, and temperature changes',
      'Molecular visualization showing atomic-level reaction mechanisms',
      'Safety protocol training with consequence demonstration',
      'Guided experiments with step-by-step instructions',
      'Assessment system with practical skill evaluation'
    ],
    innovation: 'Combines physical workspace awareness with virtual chemistry, creating a hybrid learning experience. The safety training shows what happens when protocols are violated without actual risk. Molecular visualizations help students understand why reactions occur, not just observe outcomes.',
    feasibility: {
      time: 'Basic AR lab in 3 months. Complete curriculum in 6 months.',
      skill: 'Requires Unity/AR development and chemistry domain knowledge.',
      resource: 'Development possible on standard smartphones. No special hardware needed.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 9,
      technicalDepth: 8,
      innovation: 9,
      presentationPotential: 10,
      overallImpression: 'Highly innovative application of AR for practical education. The safety training aspect adds real value. Excellent demo potential with impressive visual impact.'
    },
    improvements: [
      'Add multiplayer mode for collaborative experiments',
      'Implement physics simulation for more experiment types',
      'Create teacher dashboard for monitoring student progress',
      'Add voice commands for hands-free operation',
      'Build library of experiments covering full chemistry curriculum'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What is the difference between AR and VR?', hint: 'AR overlays virtual content on real world; VR replaces reality entirely.' },
        { question: 'How does marker-based tracking work?', hint: 'Camera detects known patterns and calculates 3D position/orientation from image.' },
        { question: 'Why use Unity for AR development?', hint: 'Cross-platform support, AR Foundation abstraction, and extensive asset ecosystem.' },
        { question: 'How do you simulate chemical reactions?', hint: 'Rule-based system for stoichiometry, particle systems for visual effects.' },
        { question: 'What is hand tracking and how is it implemented?', hint: 'ML models detect hand landmarks from camera input for gesture recognition.' }
      ],
      intermediate: [
        { question: 'How do you handle occlusion in AR?', hint: 'Depth sensing or environmental mesh to hide virtual objects behind real ones.' },
        { question: 'Explain your approach for stable virtual object placement.', hint: 'Plane detection, anchor points, and continuous pose refinement.' },
        { question: 'How do you ensure accurate chemistry in your simulations?', hint: 'Database of verified reactions, stoichiometric calculations, expert validation.' },
        { question: 'What performance optimizations are needed for mobile AR?', hint: 'LOD for models, efficient shaders, and minimizing draw calls.' },
        { question: 'How do you handle varying lighting conditions?', hint: 'Environmental lighting estimation and adaptive virtual object shading.' }
      ],
      advanced: [
        { question: 'How would you implement haptic feedback for virtual interactions?', hint: 'Controller vibration patterns, or audio-visual cues as haptic substitutes.' },
        { question: 'Discuss the cognitive load considerations in AR educational applications.', hint: 'Minimize distraction, progressive disclosure, and clear visual hierarchy.' },
        { question: 'How would you validate learning effectiveness compared to physical labs?', hint: 'Controlled studies comparing knowledge retention and practical skill transfer.' }
      ]
    },
    extensions: {
      finalYear: 'Expand to full science suite including physics and biology experiments.',
      startup: 'EdTech product for schools with limited lab facilities or safety concerns.',
      research: 'Effectiveness of AR in STEM education or novel interaction paradigms for scientific visualization.'
    },
    portfolioValue: {
      skillsDemonstrated: ['AR Development', 'Unity/C#', '3D Graphics', 'Physics Simulation', 'UX Design'],
      industryRelevance: 'AR/VR is a growing field with applications in education, training, and entertainment. Unity skills are valued by gaming and simulation companies.',
      interviewTalkingPoints: ['Explain AR tracking implementation', 'Discuss physics simulation accuracy', 'Describe hand interaction design', 'Share user study findings'],
      resumeDescription: 'Built an AR chemistry lab using Unity and ARCore/ARKit with realistic reaction simulations, safety training modules, and molecular visualization features.'
    }
  }],
  'Blockchain': [{
    title: 'Decentralized Academic Credential Verification System',
    problemStatement: 'Fake degrees are a growing problem, with employers unable to easily verify academic credentials. Current verification processes are slow, expensive, and require contacting each institution. International credentials are particularly difficult to validate.',
    proposedSolution: 'A blockchain-based credential verification system where institutions issue cryptographically signed certificates that anyone can verify instantly without contacting the issuing institution. The system uses DIDs and Verifiable Credentials standards for interoperability.',
    techStack: {
      frontend: ['React', 'TypeScript', 'Ethers.js'],
      backend: ['Node.js', 'Express'],
      database: ['IPFS', 'PostgreSQL'],
      aiModels: [],
      apis: ['Ethereum', 'DID methods', 'Verifiable Credentials']
    },
    coreFeatures: [
      'Institution onboarding with multi-sig governance',
      'Credential issuance with selective disclosure support',
      'QR-code based instant verification for employers',
      'Student wallet for managing multiple credentials',
      'Revocation registry for expired or withdrawn credentials',
      'Analytics dashboard for institutions',
      'Integration APIs for existing university systems'
    ],
    innovation: 'Uses W3C Verifiable Credentials standard ensuring global interoperability. Selective disclosure allows students to prove qualifications without revealing unnecessary information. The anchoring approach minimizes blockchain costs while maintaining verifiability.',
    feasibility: {
      time: 'MVP in 3 months on testnet. Production-ready in 6 months.',
      skill: 'Requires blockchain fundamentals, cryptography basics, and web development.',
      resource: 'Testnet deployment free. Mainnet minimal costs with anchoring approach.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 8,
      technicalDepth: 8,
      innovation: 7,
      presentationPotential: 8,
      overallImpression: 'Practical blockchain application solving real problem. Good balance of technical depth and usability. Demo can show end-to-end flow from issuance to verification.'
    },
    improvements: [
      'Add skills endorsements from employers',
      'Implement learning pathway tracking',
      'Create integration with job portals',
      'Add gamification for continuous learning',
      'Build consortium model for multi-institution governance'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What makes blockchain suitable for credential verification?', hint: 'Immutability, decentralized trust, and cryptographic verification without intermediaries.' },
        { question: 'What is a DID and how is it different from traditional identifiers?', hint: 'Decentralized Identifier is user-controlled, globally unique, and cryptographically verifiable.' },
        { question: 'Explain the structure of a Verifiable Credential.', hint: 'Contains issuer DID, subject claims, cryptographic proof, and metadata.' },
        { question: 'What is IPFS and why use it for credential storage?', hint: 'Content-addressed distributed storage; credentials retrievable by hash from any node.' },
        { question: 'How do digital signatures ensure credential authenticity?', hint: 'Institution signs with private key; anyone can verify using public key.' }
      ],
      intermediate: [
        { question: 'How do you handle credential revocation?', hint: 'Revocation registry on-chain with efficient lookup using accumulator or bitstring.' },
        { question: 'Explain selective disclosure and zero-knowledge proofs in your system.', hint: 'Prove specific claims without revealing entire credential using ZK techniques.' },
        { question: 'How do you minimize blockchain transaction costs?', hint: 'Batch anchoring, merkle roots, and off-chain storage with on-chain references.' },
        { question: 'What is the governance model for institution onboarding?', hint: 'Multi-sig approval process, reputation staking, and community voting.' },
        { question: 'How do you ensure credential data privacy?', hint: 'Off-chain storage, encryption, and user-controlled sharing with consent.' }
      ],
      advanced: [
        { question: 'How would you implement cross-chain credential verification?', hint: 'Universal resolver for DIDs, credential format standardization, and bridge contracts.' },
        { question: 'Discuss legal and regulatory considerations for digital credentials.', hint: 'GDPR compliance, right to be forgotten, and alignment with eIDAS regulations.' },
        { question: 'How would you handle credential format evolution over time?', hint: 'Schema versioning, backward compatibility, and migration tooling.' }
      ]
    },
    extensions: {
      finalYear: 'Expand to professional certifications, work experience verification, and skill assessments.',
      startup: 'Credential infrastructure provider for educational institutions and employers.',
      research: 'Privacy-preserving credential systems or trust models for decentralized verification.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Blockchain Development', 'Smart Contracts', 'Cryptography', 'Decentralized Systems', 'Web3'],
      industryRelevance: 'Blockchain and Web3 skills are sought after by fintech companies and enterprises exploring decentralized solutions. Credential verification is a growing use case.',
      interviewTalkingPoints: ['Explain DID and Verifiable Credentials standards', 'Discuss gas optimization strategies', 'Describe privacy-preserving techniques', 'Share verification performance metrics'],
      resumeDescription: 'Implemented a blockchain-based credential verification system using Ethereum and IPFS, enabling instant verification of academic credentials with selective disclosure.'
    }
  }],
  'Cloud Computing': [{
    title: 'Multi-Cloud Cost Optimizer with AI-Driven Recommendations',
    problemStatement: 'Organizations using multiple cloud providers struggle with cost visibility and optimization. Each provider has different pricing models, and manual analysis is time-consuming. Over-provisioned resources and unused services waste significant budget without visibility.',
    proposedSolution: 'A unified dashboard that aggregates cloud spending across AWS, Azure, and GCP, provides AI-driven optimization recommendations, and automates cost-saving actions. The system learns usage patterns to predict future costs and suggest reserved instance purchases.',
    techStack: {
      frontend: ['React', 'TypeScript', 'Recharts', 'Tailwind CSS'],
      backend: ['Python', 'FastAPI', 'Celery'],
      database: ['PostgreSQL', 'TimescaleDB'],
      aiModels: ['Prophet for forecasting', 'Anomaly detection'],
      apis: ['AWS Cost Explorer', 'Azure Cost Management', 'GCP Billing']
    },
    coreFeatures: [
      'Unified cost dashboard with drill-down by service, team, and project',
      'Real-time anomaly detection for unexpected spending spikes',
      'Reserved instance and savings plan recommendations',
      'Idle resource identification with one-click termination',
      'Budget alerts with forecasted month-end spending',
      'Tag-based cost allocation with enforcement policies',
      'Automated rightsizing recommendations based on utilization'
    ],
    innovation: 'Unlike vendor-specific tools, provides unified view with cross-cloud optimization opportunities like workload placement. The ML models learn organization-specific patterns rather than using generic thresholds. Automated actions can implement savings without manual intervention.',
    feasibility: {
      time: 'Single cloud integration in 6 weeks. Multi-cloud in 4 months.',
      skill: 'Requires cloud platform knowledge, API integration, and basic ML.',
      resource: 'Free tier cloud APIs sufficient for development. Minimal hosting costs.',
      riskLevel: 'Medium'
    },
    evaluation: {
      problemRelevance: 9,
      technicalDepth: 8,
      innovation: 7,
      presentationPotential: 8,
      overallImpression: 'Highly practical project addressing real enterprise pain point. The multi-cloud focus differentiates from vendor tools. Good demo potential showing real savings opportunities.'
    },
    improvements: [
      'Add carbon footprint tracking alongside cost',
      'Implement policy-as-code for governance automation',
      'Create Slack/Teams integration for alerts',
      'Build what-if scenarios for architecture changes',
      'Add vendor negotiation support with usage reports'
    ],
    vivaQuestions: {
      basic: [
        { question: 'What are the main cloud pricing models?', hint: 'On-demand, reserved, spot/preemptible, and savings plans with different trade-offs.' },
        { question: 'How do you access cloud billing data programmatically?', hint: 'Each provider has billing APIs; AWS Cost Explorer, Azure Cost Management API, GCP Billing.' },
        { question: 'What is rightsizing and why is it important?', hint: 'Matching instance size to actual workload requirements to avoid over-provisioning.' },
        { question: 'Explain the concept of cloud cost allocation tags.', hint: 'Metadata labels for attributing costs to projects, teams, or environments.' },
        { question: 'What time-series database did you use and why?', hint: 'TimescaleDB for efficient time-range queries on billing data with SQL compatibility.' }
      ],
      intermediate: [
        { question: 'How do you normalize costs across different cloud providers?', hint: 'Common taxonomy, currency conversion, and comparable service mapping.' },
        { question: 'Explain your anomaly detection approach for spending spikes.', hint: 'Baseline modeling, seasonal adjustment, and configurable sensitivity thresholds.' },
        { question: 'How do you calculate reserved instance recommendations?', hint: 'Usage analysis, break-even calculation, and risk assessment for commitment.' },
        { question: 'What is the challenge with near-real-time cost visibility?', hint: 'Billing data delays, estimate accuracy, and API rate limits.' },
        { question: 'How do you handle multi-currency and regional pricing?', hint: 'Normalize to single currency, track exchange rates, and handle regional variations.' }
      ],
      advanced: [
        { question: 'How would you implement automated cost optimization actions?', hint: 'Policy rules, approval workflows, blast radius limits, and rollback capabilities.' },
        { question: 'Discuss the trade-offs between reserved instances and spot instances.', hint: 'Commitment vs flexibility, workload interruption tolerance, and discount levels.' },
        { question: 'How would you build forecasting for organizations with rapidly changing cloud usage?', hint: 'Adaptive models, business context integration, and uncertainty quantification.' }
      ]
    },
    extensions: {
      finalYear: 'Add Kubernetes cost optimization and FinOps practices automation.',
      startup: 'Cloud cost management SaaS for SMBs with limited cloud expertise.',
      research: 'Workload placement optimization algorithms or sustainable cloud computing metrics.'
    },
    portfolioValue: {
      skillsDemonstrated: ['Cloud Architecture', 'Multi-Cloud Integration', 'Data Visualization', 'ML for Forecasting', 'API Integration'],
      industryRelevance: 'FinOps is a critical discipline as cloud spending grows. Cloud cost management skills are essential for DevOps and cloud engineering roles at enterprises.',
      interviewTalkingPoints: ['Explain multi-cloud API integration challenges', 'Discuss forecasting model selection', 'Describe anomaly detection approach', 'Share cost savings achieved in testing'],
      resumeDescription: 'Built a multi-cloud cost optimizer aggregating AWS, Azure, and GCP spending with AI-driven recommendations, achieving 30% cost reduction identification in pilot deployments.'
    }
  }]
};

function getRandomTemplate(domain: Domain): ProjectOutput {
  const templates = projectTemplates[domain];
  return templates[Math.floor(Math.random() * templates.length)];
}

export function generateProject(data: GenerateFormData): Promise<ProjectOutput> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const template = getRandomTemplate(data.domain);
      
      // Customize based on difficulty and academic level
      const customized: ProjectOutput = {
        ...template,
        feasibility: {
          ...template.feasibility,
          riskLevel: data.difficulty === 'Easy' ? 'Low' : data.difficulty === 'Medium' ? 'Medium' : 'High'
        }
      };
      
      resolve(customized);
    }, 2000);
  });
}

export function validateProject(data: ValidateFormData): Promise<ProjectOutput> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const template = getRandomTemplate(data.intendedDomain);
      
      // Create a validated version based on user input
      const validated: ProjectOutput = {
        ...template,
        title: `Enhanced: ${data.ideaDescription.slice(0, 50)}...`,
        problemStatement: `Based on your idea: "${data.ideaDescription.slice(0, 100)}..." - ${template.problemStatement}`,
      };
      
      resolve(validated);
    }, 2500);
  });
}
