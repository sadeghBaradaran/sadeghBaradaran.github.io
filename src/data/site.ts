// Single source of truth for the site's personal content.
// Every fact here comes from the CV (public/Sadegh_Baradaran_CV.pdf). Keep it that way.

export const profile = {
  name: 'Sadegh Baradaran',
  role: 'DevOps & Cloud Platform Engineer',
  availability: 'Open to remote roles and relocation within Europe',
  headline: 'I run production Kubernetes, on AWS and on-prem.',
  intro:
    'DevOps and cloud platform engineer for telecom and digital-advertising platforms. Leading a migration of 25+ services to AWS (EKS, Terraform, GitHub Actions with OIDC), operating hybrid K3s clusters and a multi-tenant data platform.',
  email: 'sadegh.baradaran.dev@gmail.com',
  github: 'https://github.com/sadeghBaradaran',
  linkedin: 'https://www.linkedin.com/in/sadeq-baradaran',
  cv: '/Sadegh_Baradaran_CV.pdf',
  // Contact form delivery through Web3Forms (https://web3forms.com). The access key is
  // public by design: it only lets this form send to the inbox it was created for.
  // Empty: the form falls back to opening the visitor's mail app.
  formEndpoint: 'https://api.web3forms.com/submit',
  formAccessKey: '382f262c-ae3e-4d87-95bb-3e2bf90e9a2b',
};

export const stats = [
  { icon: 'cloud', value: '25+', label: 'services migrated to AWS' },
  { icon: 'clock', value: '3d → 1d', label: 'deploy time after GitOps' },
  { icon: 'layers', value: '10+', label: 'telecom customer environments' },
  { icon: 'server', value: '20', label: 'K3s nodes operated on-prem' },
] as const;

export const principles = [
  {
    title: 'GitOps as the delivery path',
    body: 'A shared Helm chart, images built in CI, and Argo CD (App of Apps, ApplicationSets, Image Updater) so services and environments deploy from Git.',
  },
  {
    title: 'No long-lived keys',
    body: 'CI federates into AWS through GitHub OIDC, workloads get least-privilege roles through EKS Pod Identity, and secrets arrive from Secrets Manager or Vault via External Secrets.',
  },
  {
    title: 'Infrastructure you can rebuild',
    body: 'Terraform for AWS with encrypted, locked remote state. Ansible for highly available K3s, from bootstrap to monitoring, so a new customer environment is a repeatable run.',
  },
  {
    title: 'Observability as code',
    body: 'Grafana dashboards and alert packs shipped through ConfigMaps, Helm and API imports, with redundant rules consolidated to cut alert noise.',
  },
];

export const experience = [
  {
    company: 'VOX Solutions',
    role: 'DevOps Engineer, Cloud Platform (AWS)',
    period: 'Jan 2026 – Present',
    place: 'Remote',
    points: [
      'Lead the migration of 25+ services from self-hosted tooling to AWS: Harbor to Amazon ECR, GitLab CI to GitHub Actions, without disrupting deployments.',
      'Provisioned the AWS environment with Terraform: EKS, multi-AZ VPC, RDS PostgreSQL, DocumentDB, ElastiCache, ECR, Route 53 and ACM.',
      'Removed long-lived AWS keys with GitHub OIDC and EKS Pod Identity; secrets flow from AWS Secrets Manager through External Secrets.',
      'Operate three on-prem K3s clusters (20 nodes) running a multi-tenant data platform for 8 telecom operators: Kafka, MinIO, Nessie, Dremio, Spark.',
      'Built a serverless anti-phishing data pipeline with Lambda, EventBridge, S3 and CloudFront.',
    ],
  },
  {
    company: 'VOX Solutions',
    role: 'DevOps Engineer, Kubernetes Platform (On-Premises)',
    period: 'Feb 2023 – Dec 2025',
    place: 'Remote',
    points: [
      'Operated production and staging K3s platforms across 10+ telecom customer environments, including a 7-node platform running 12+ microservices.',
      'Standardized GitOps delivery with a shared Helm chart, GitLab CI and Argo CD, cutting deployment execution from about 3 days to 1.',
      'Automated HA K3s provisioning with Ansible, including Prometheus, Grafana and Loki setup.',
      'Migrated stateful workloads (3-node Kafka on Strimzi, PostgreSQL, Redis) against a sub-4-hour recovery objective.',
      'Automated Authentik SSO and RBAC for 10+ applications; managed secrets with HashiCorp Vault.',
    ],
  },
  {
    company: 'Dayan',
    role: 'DevOps Engineer',
    period: 'Dec 2021 – Jan 2023',
    place: 'On-site',
    points: [
      'Streamlined delivery and testing with Azure Pipelines, shortening the development cycle by 40%.',
      'Moved a monolith to containerized microservices on Docker Swarm, cutting infrastructure costs by 30%.',
      'Set up centralized monitoring, logging and tracing with Prometheus exporters and the ELK stack.',
    ],
  },
];

// The delivery path from the current AWS migration, as described in the CV.
// Snippets are simplified illustrations of the pattern, not copies of client code.
export const pipeline = [
  {
    id: 'commit',
    label: 'git push',
    tool: 'GitHub',
    detail:
      'Every change starts as a commit. Application code and environment config both live in Git, so the history of the platform is the history of the repo.',
    file: 'platform-gitops/',
    lang: 'bash',
    code: `platform-gitops/
├── charts/service/          # one shared Helm chart for every service
├── apps/
│   ├── root.yaml            # App of Apps entry point
│   └── services.yaml        # ApplicationSet: one app per service per env
└── envs/
    ├── staging/values/      # per-service overrides
    └── production/values/`,
  },
  {
    id: 'ci',
    label: 'Build',
    tool: 'GitHub Actions',
    detail:
      'Reusable workflows with build caching build and test each service. Migrated from GitLab CI for 25+ services without a deploy freeze.',
    file: '.github/workflows/service.yml',
    lang: 'yaml',
    code: `on:
  push:
    branches: [main]

jobs:
  build:
    uses: ./.github/workflows/build-service.yml   # shared by every service
    with:
      service: billing-api
      cache: true
    permissions:
      id-token: write    # needed for OIDC, see next stage
      contents: read`,
  },
  {
    id: 'auth',
    label: 'Authenticate',
    tool: 'GitHub OIDC → IAM',
    detail:
      'CI exchanges a short-lived OIDC token for an IAM role. There are no long-lived AWS access keys stored anywhere in CI.',
    file: 'iam/github-oidc.tf',
    lang: 'hcl',
    code: `data "aws_iam_policy_document" "github_trust" {
  statement {
    actions = ["sts:AssumeRoleWithWebIdentity"]
    principals {
      type        = "Federated"
      identifiers = [aws_iam_openid_connect_provider.github.arn]
    }
    condition {
      test     = "StringLike"
      variable = "token.actions.githubusercontent.com:sub"
      values   = ["repo:my-org/*:ref:refs/heads/main"]
    }
  }
}`,
  },
  {
    id: 'registry',
    label: 'Push image',
    tool: 'Amazon ECR',
    detail: 'Images land in ECR, replacing the self-hosted Harbor registry.',
    file: '.github/workflows/build-service.yml',
    lang: 'yaml',
    code: `- uses: aws-actions/configure-aws-credentials@v4
  with:
    role-to-assume: \${{ vars.CI_ROLE_ARN }}   # short-lived, no stored keys
    aws-region: \${{ vars.AWS_REGION }}

- uses: aws-actions/amazon-ecr-login@v2
  id: ecr

- run: |
    docker build -t $REGISTRY/$SERVICE:$GITHUB_SHA .
    docker push $REGISTRY/$SERVICE:$GITHUB_SHA`,
  },
  {
    id: 'gitops',
    label: 'Sync',
    tool: 'Argo CD',
    detail:
      'App of Apps and ApplicationSets define every service per environment. Image Updater picks up new tags, and Argo CD reconciles the cluster to Git.',
    file: 'apps/services.yaml',
    lang: 'yaml',
    code: `apiVersion: argoproj.io/v1alpha1
kind: ApplicationSet
metadata:
  name: services
spec:
  generators:
    - git:
        repoURL: https://github.com/my-org/platform-gitops
        directories:
          - path: envs/*/values/*
  template:
    spec:
      source:
        path: charts/service
      syncPolicy:
        automated: { prune: true, selfHeal: true }`,
  },
  {
    id: 'run',
    label: 'Run',
    tool: 'Amazon EKS',
    detail:
      'Workloads run on EKS in a multi-AZ VPC, get least-privilege IAM through Pod Identity, and read secrets from AWS Secrets Manager via External Secrets.',
    file: 'charts/service/templates/externalsecret.yaml',
    lang: 'yaml',
    code: `apiVersion: external-secrets.io/v1beta1
kind: ExternalSecret
metadata:
  name: {{ .Values.name }}
spec:
  refreshInterval: 1h
  secretStoreRef:
    kind: ClusterSecretStore
    name: aws-secrets-manager      # auth via EKS Pod Identity
  dataFrom:
    - extract:
        key: {{ .Values.env }}/{{ .Values.name }}`,
  },
];

// Hero architecture card. Layers of the platform as described in the CV.
export const architecture = [
  {
    icon: 'branch',
    title: 'Delivery',
    meta: 'GitOps',
    kind: 'delivery',
    parts: ['GitHub Actions', 'OIDC → IAM', 'Amazon ECR', 'Argo CD'],
  },
  {
    icon: 'cloud',
    title: 'AWS',
    meta: 'multi-AZ VPC',
    kind: 'aws',
    parts: ['EKS', 'RDS PostgreSQL', 'DocumentDB', 'ElastiCache', 'Route 53 + ACM'],
  },
  {
    icon: 'server',
    title: 'On-prem K3s',
    meta: '3 clusters · 20 nodes',
    kind: 'onprem',
    parts: ['Kafka', 'MinIO', 'Nessie', 'Dremio', 'Spark'],
  },
  {
    icon: 'key',
    title: 'Secrets & identity',
    meta: 'no long-lived keys',
    kind: 'sec',
    parts: ['Pod Identity', 'Secrets Manager', 'External Secrets', 'Vault'],
  },
  {
    icon: 'activity',
    title: 'Observability',
    meta: 'as code',
    kind: 'obs',
    parts: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager'],
  },
] as const;

export const toolchain = [
  {
    group: 'Containers & orchestration',
    icon: 'box',
    use: 'K3s on-prem and EKS on AWS, with one shared Helm chart for every service.',
    items: ['Kubernetes', 'K3s', 'Docker', 'Docker Swarm', 'Helm'],
  },
  {
    group: 'CI/CD & GitOps',
    icon: 'branch',
    use: 'Moved 25+ services from GitLab CI to GitHub Actions; Argo CD deploys everything from Git.',
    items: ['GitHub Actions', 'GitLab CI', 'Argo CD', 'Harbor', 'Azure Pipelines'],
  },
  {
    group: 'Cloud & IaC',
    icon: 'cloud',
    use: 'Terraform for the AWS environment; Ansible for highly available K3s from bootstrap to monitoring.',
    items: ['AWS', 'EKS', 'Terraform', 'Ansible', 'Lambda', 'CloudFront', 'Linux'],
  },
  {
    group: 'Networking',
    icon: 'network',
    use: 'Ingress, DNS and load balancing for clusters on AWS and on bare metal.',
    items: ['AWS ALB', 'ExternalDNS', 'NGINX Ingress', 'Traefik', 'MetalLB', 'CoreDNS'],
  },
  {
    group: 'Observability',
    icon: 'activity',
    use: 'Monitoring set up with every cluster; dashboards and alert packs shipped as code.',
    items: ['Prometheus', 'Grafana', 'Loki', 'Alertmanager', 'OpenTelemetry', 'ELK'],
  },
  {
    group: 'Security & identity',
    icon: 'shield',
    use: 'No long-lived keys in CI; Vault for secrets and Authentik SSO with RBAC for 10+ apps.',
    items: ['HashiCorp Vault', 'External Secrets', 'Authentik', 'OAuth2', 'RBAC'],
  },
  {
    group: 'Data & messaging',
    icon: 'database',
    use: 'A multi-tenant data platform for 8 telecom operators; migrated Kafka, PostgreSQL and Redis.',
    items: ['Kafka (Strimzi)', 'PostgreSQL', 'Redis', 'MinIO', 'Dremio', 'Spark'],
  },
  {
    group: 'Code & AI tooling',
    icon: 'code',
    use: 'Python and Bash for automation; exploring agentic workflows with local models.',
    items: ['Python', 'Bash', 'Ollama', 'n8n', 'MCP'],
  },
] as const;

export const education = [
  {
    school: 'Ferdowsi University of Mashhad',
    degree: 'M.Sc. Computer Software Engineering',
    period: '2022 – 2024',
    note: 'Research assistant, Cloud Computing Lab: HPC, CUDA, cloud and fog computing.',
  },
  {
    school: 'Ferdowsi University of Mashhad',
    degree: 'B.Sc. Computer Software Engineering',
    period: '2017 – 2021',
  },
];

export const certifications = [
  'AWS Cloud Technical Essentials',
  'Introduction to GitOps',
  'Terraform Fundamentals',
  'Grafana Loki',
];

export const languages = ['English (professional working)', 'Persian (native)'];
