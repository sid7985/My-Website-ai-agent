export interface AgentMeta {
    id: string;
    role: string;
    title: string;
    icon: string;
    description: string;
    color: string;
}

export interface AgentEvent {
    agent: string;
    type: "code_chunk" | "log" | "diagram_node" | "test_result" | "kanban_move" | "security_scan" | "user_story";
    content: string;
    progress: number;
    timestamp?: string;
}

export const AGENTS: AgentMeta[] = [
    {
        id: "frontend_dev",
        role: "FRONTEND_DEV",
        title: "Frontend Dev",
        icon: "html",
        description: "Builds responsive UIs with modern frameworks.",
        color: "cyan",
    },
    {
        id: "backend_dev",
        role: "BACKEND_DEV",
        title: "Backend Dev",
        icon: "database",
        description: "Develops robust APIs, logic, and server infrastructure.",
        color: "green",
    },
    {
        id: "architect",
        role: "ARCHITECT",
        title: "Architect",
        icon: "architecture",
        description: "Designs scalable system structures and database schemas.",
        color: "purple",
    },
    {
        id: "qa_engineer",
        role: "QA_ENGINEER",
        title: "QA Engineer",
        icon: "bug_report",
        description: "Writes test suites and ensures bug-free deployment.",
        color: "yellow",
    },
    {
        id: "devops",
        role: "DEVOPS",
        title: "DevOps",
        icon: "cloud_sync",
        description: "Manages CI/CD pipelines and cloud infrastructure.",
        color: "red",
    },
    {
        id: "security",
        role: "SECURITY_OPS",
        title: "Security",
        icon: "security",
        description: "Audits code for vulnerabilities and best practices.",
        color: "indigo",
    },
    {
        id: "business_analyst",
        role: "BUSINESS_ANALYST",
        title: "Business Analyst",
        icon: "analytics",
        description: "Refines requirements and creates detailed user stories.",
        color: "blue",
    },
    {
        id: "product_manager",
        role: "PROJECT_MANAGER",
        title: "Product Manager",
        icon: "rocket_launch",
        description: "Oversees timelines, feature prioritization, and roadmap.",
        color: "orange",
    },
];

export const AGENT_NAMES = AGENTS.map((a) => a.title);

// Mock code snippets for demo
export const MOCK_FRONTEND_CODE = [
    "import React, { useState, useEffect } from 'react';",
    "",
    "export const Dashboard = () => {",
    "  const [data, setData] = useState(null);",
    "  // Fetching real-time metrics",
    "  useEffect(() => {",
    "    connectStream('wss://api.devforge.ai');",
    "  }, []);",
    "",
    "  return (",
    "    <div className=\"grid\">",
    "      <StatusPanel active={true} />",
    "      <MetricsChart data={data} />",
    "    </div>",
    "  );",
    "};",
];

export const MOCK_BACKEND_CODE = [
    "GET /api/v1/health 200 OK 12ms",
    "POST /api/v1/auth/login 200 OK 45ms",
    "GET /api/v1/users/me 200 OK 22ms",
    ">> Streaming data to client: 34kb",
    "",
    "@app.route('/api/orders', methods=['POST'])",
    "def create_order():",
    "    data = request.json",
    "    validate_schema(data)",
    "    db.session.add(Order(**data))",
    "    db.session.commit()",
];

export const MOCK_TEST_RESULTS = [
    { name: "Unit Tests: Auth Module", status: "pass" },
    { name: "Integ: Payment Gateway", status: "pass" },
    { name: "E2E: User Signup Flow", status: "pass" },
    { name: "Load: 500ms Latency", status: "warn" },
    { name: "Security Audit Scan", status: "pending" },
];

export const MOCK_DEVOPS_LOGS = [
    "> Step 5/8 : COPY . .",
    "> Step 6/8 : RUN npm run build",
    "[+] Cluster auto-scaling triggered",
    "> Scaling up worker-pool-01 to 5 nodes",
    "> Provisioning ec2-instance-i-0abc123...",
    "[+] Pod 'api-service-7d6f8' is Running",
    "[+] Service 'frontend-lb' external IP assigned",
    "> Verifying health checks... OK",
    "(-) Deployment rollout status: 4/5 replicas",
    "> Waiting for final replica...",
    "[SUCCESS] CI/CD Pipeline #4052 completed.",
    "> Starting log rotation...",
];

export const MOCK_SECURITY_CHECKS = [
    { name: "Dependency Check", status: "checking" },
    { name: "SQL Injection Scan", status: "pass" },
    { name: "XSS Vulnerabilities", status: "pending" },
    { name: "API Auth Validation", status: "pending" },
];

export const MOCK_USER_STORY = {
    id: "#402",
    persona: "As a premium user,",
    want: "I want to export my analytics reports in PDF format,",
    so: "So that I can share quarterly results with stakeholders.",
    criteria: [
        "Export button visible on dashboard",
        "PDF includes charts & tables",
        "Generates under 2s",
    ],
};

export const MOCK_KANBAN = {
    todo: ["Update API Docs", "Q3 Planning"],
    inProgress: ["MVP Release"],
    done: ["Auth Refactor", "Client Demo"],
};

export const MOCK_BUILD_LOGS = [
    { time: "14:02:29", agent: "SECURITY", text: "Initial handshake verified. Encrypted channel established.", color: "text-green-400" },
    { time: "14:02:30", agent: "ARCHITECT", text: "Parsing `project_config.json`. Blueprint validation successful.", color: "text-blue-400" },
    { time: "14:02:31", agent: "DB_ADMIN", text: "Initializing PostgreSQL instance. Generating migrations...", color: "text-purple-400" },
    { time: "14:02:33", agent: "ARCHITECT", text: "Structure validation passed. Beginning component scaffolding.", color: "text-blue-400" },
    { time: "14:02:34", agent: "API_INT", text: "Detected Stripe dependency. Injecting API keys from secure vault.", color: "text-yellow-400" },
    { time: "14:02:34", agent: "FRONTEND", text: "Creating `RestaurantCard.tsx`. Importing shared UI library.", color: "text-cyan-400" },
    { time: "14:02:35", agent: "DEVOPS", text: "Docker container spin-up initiated. Port 3000 exposed.", color: "text-red-400" },
    { time: "14:02:36", agent: "QA_BOT", text: "Watching file system for changes. Test runner standing by.", color: "text-orange-400" },
];
