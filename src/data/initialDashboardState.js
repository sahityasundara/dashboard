
export const initialDashboardState = {
  dashboard: {
    categories: [
      {
        id: "cspm-executive",
        name: "CSPM Executive Dashboard",
        widgets: [
          {
            id: "cloud-accounts",
            name: "Cloud Accounts",
            type: "summary-chart",
            data: {
              total: 2,
              connected: 1,
              notConnected: 2
            },
            description: "This widget shows the status of cloud account connections."
          },
          {
            id: "cloud-account-risk-assessment",
            name: "Cloud Account Risk Assessment",
            type: "risk-gauge",
            data: {
              total: 9659,
              failed: 988,
              warning: 168,
              notAvailable: 36,
              // CORRECTED: Removed the extra double quote before 7263
              passed: 7263
            },
            description: "This widget provides an overview of cloud account risk assessments."
          }
        ]
      },
      {
        id: "cwpp-dashboard",
        name: "CWPP Dashboard",
        widgets: [
          {
            id: "top-5-namespace-specific-alerts",
            name: "Top 5 Namespace Specific Alerts",
            type: "empty-graph",
            data: { content: "No Graph data available!" },
            description: "No Graph data available!"
          },
          {
            id: "workload-alerts",
            name: "Workload Alerts",
            type: "empty-graph",
            data: { content: "No Graph data available!" },
            description: "No Graph data available!"
          }
        ]
      },
      {
        id: "registry-scan",
        name: "Registry Scan",
        widgets: [
          {
            id: "image-risk-assessment",
            name: "Image Risk Assessment",
            type: "progress-bar-stack",
            data: {
              totalVulnerabilities: 1470,
              critical: 6,
              high: 90,
              medium: 500,
              low: 874
            },
            description: "This widget provides an overview of image risk assessments."
          },
          {
            id: "image-security-issues",
            name: "Image Security Issues",
            type: "progress-bar-stack",
            data: {
              totalImages: 2,
              critical: 2,
              high: 2,
              medium: 0,
              low: 0
            },
            description: "This widget highlights image security issues."
          }
        ]
      },
     
    ],
     availableWidgets: [
      {
        id: "cloud-accounts",
        name: "Cloud Accounts",
        category: "CSPM Executive Dashboard",
        type: "summary-chart",
        description: "Shows the status of cloud account connections."
      },
      {
        id: "cloud-account-risk-assessment",
        name: "Cloud Account Risk Assessment",
        category: "CSPM Executive Dashboard",
        type: "risk-gauge",
        description: "Overview of cloud account risk assessments."
      },
      {
        id: "top-5-namespace-specific-alerts",
        name: "Top 5 Namespace Specific Alerts",
        category: "CWPP Dashboard",
        type: "empty-graph",
        description: "Namespace specific alert data."
      },
      {
        id: "workload-alerts",
        name: "Workload Alerts",
        category: "CWPP Dashboard",
        type: "empty-graph",
        description: "Workload alert data."
      },
      {
        id: "image-risk-assessment",
        name: "Image Risk Assessment",
        category: "Registry Scan",
        type: "progress-bar-stack",
        description: "Overview of image risk assessments."
      },
      {
        id: "image-security-issues",
        name: "Image Security Issues",
        category: "Registry Scan",
        type: "progress-bar-stack",
        description: "Highlights image security issues."
      },
      {      id: "security-score",
        name: "Overall Security Score",
        category: "CSPM Executive Dashboard",
        type: "score-card",
        description: "An overall security posture score."
      },
      {
        id: "latest-threats",
        name: "Latest Threat Intelligence",
        category: "CWPP Dashboard",
        type: "news-feed",
        description: "Recent threats and vulnerabilities."
      }
    ]
  }
};