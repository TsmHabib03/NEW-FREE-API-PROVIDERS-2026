/* Provider records shared by discovery and setup. Referral URLs are retained verbatim.
   Availability is separate from public Checked evidence and successful usage verification.
   off = disabled archive (including owner disables); review = unresolved evidence.
   check requires dated live-site/signup/terms evidence. It never proves inference.
   verification requires dated successful account access + request, expires in 30 days.
   rank orders only non-pinned records within their category; softwareNote has no rank weight.
   Keep the original addedAt when a provider returns or its record is edited or checked. */
window.PROVIDERS = [
  {
    "id": "venice",
    "name": "Venice",
    "url": "https://venice.ai/chat?ref=Nb9AOZ",
    "logo": "assets/venice-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-15",
    "rank": 1,
    "kind": "app",
    "protocol": [
      "openai"
    ],
    "freeShape": "free-app",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "Llama",
      "DeepSeek",
      "Qwen",
      "FLUX"
    ],
    "modelsNote": "Examples of model families. Availability and privacy modes vary by model.",
    "blurb": "Chat, write code and generate images, video or audio with Venice AI. By default, your chat history stays in your browser.",
    "offer": "The free app includes 10 text prompts and 15 image prompts per day. API calls use paid credits.",
    "guide": null,
    "docsUrl": "https://docs.venice.ai/overview/about-venice",
    "featured": false,
    "directorySection": "Cloud AI apps / resources",
    "badges": [
      "Free chat",
      "Paid API",
      "Referral"
    ],
    "serviceType": "AI app and API",
    "installNeeded": false,
    "actionLabel": "Open Venice",
    "authType": "api-key",
    "evidence": {
      "checkedAt": "2026-12-15T10:14:21.279Z",
      "summary": "The free app includes 10 text prompts and 15 image prompts per day. API calls use paid credits.",
      "sources": [
        "https://venice.ai/chat",
        "https://venice.ai/pricing",
        "https://venice.ai/privacy",
        "https://docs.venice.ai/overview/about-venice"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "terms": "The free app includes 10 text prompts and 15 image prompts per day. API calls use paid credits.",
      "checkedAt": "2026-12-15T10:14:21.279Z",
      "sources": [
        "https://venice.ai/chat",
        "https://venice.ai/pricing",
        "https://venice.ai/privacy",
        "https://docs.venice.ai/overview/about-venice"
      ]
    }
  },
  {
    "id": "yzmao",
    "name": "Yzmao",
    "url": "https://api.yzmao.cn/sign-up?aff=3aO8",
    "logo": "assets/yzmao-logo.webp",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-20",
    "rank": 2,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Free signup/inference allowance not established by public status or catalog.",
    "offer": "Free signup/inference allowance not established by public status or catalog.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.422Z",
      "summary": "Free signup/inference allowance not established by public status or catalog.",
      "sources": [
        "https://api.yzmao.cn/",
        "https://api.yzmao.cn/sign-up?aff=3aO8",
        "https://api.yzmao.cn/api/status",
        "https://api.yzmao.cn/api/pricing",
        "https://api.yzmao.cn/static/js/vendor-ui-primitives.25755e2a57.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "qianxing",
    "name": "Qianxing",
    "url": "https://fast.qianxing.pro/sign-up?aff=5cFdcwpR",
    "logo": "assets/qianxing-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-20",
    "rank": 1,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Free allowance not established; public pricing has 50 catalog entries.",
    "offer": "Free allowance not established; public pricing has 50 catalog entries.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.769Z",
      "summary": "Free allowance not established; public pricing has 50 catalog entries.",
      "sources": [
        "https://fast.qianxing.pro/",
        "https://fast.qianxing.pro/sign-up?aff=5cFdcwpR",
        "https://fast.qianxing.pro/api/status",
        "https://fast.qianxing.pro/api/pricing",
        "https://fast.qianxing.pro/static/js/lib-react.318395377d.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "hcnsec",
    "name": "HCNsec",
    "url": "https://api.hcnsec.cn/sign-up?aff=4sOL",
    "logo": "assets/hcnsec-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-20",
    "rank": 21,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "HCNsec is disabled in this directory.",
    "offer": "",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.787Z",
      "summary": "Public-benefit domestic model gateway with free-user references, signup/check-in and quiz rewards; universal amount unconfirmed.",
      "sources": [
        "https://api.hcnsec.cn/",
        "https://api.hcnsec.cn/sign-up?aff=4sOL",
        "https://api.hcnsec.cn/api/status",
        "https://api.hcnsec.cn/api/pricing",
        "https://hcnote.cn/",
        "https://api.hcnsec.cn/static/js/vendor-ui-primitives.25755e2a57.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:52.787Z",
      "terms": "Public-benefit domestic model gateway with free-user references, signup/check-in and quiz rewards; universal amount unconfirmed.",
      "sources": [
        "https://api.hcnsec.cn/",
        "https://api.hcnsec.cn/sign-up?aff=4sOL",
        "https://api.hcnsec.cn/api/status",
        "https://api.hcnsec.cn/api/pricing",
        "https://hcnote.cn/",
        "https://api.hcnsec.cn/static/js/vendor-ui-primitives.25755e2a57.js"
      ]
    },
    "updatedAt": "2026-12-14"
  },
  {
    "id": "foundable",
    "name": "Foundable",
    "url": "https://foundable.com/r/7R77XQ2",
    "logo": "assets/foundable-logo.ico",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-20",
    "rank": 1,
    "kind": "unknown",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Start-free advertised; API allowance and generic inference access not established.",
    "offer": "Start-free advertised; API allowance and generic inference access not established.",
    "guide": null,
    "featured": false,
    "directorySection": "Cloud AI apps / resources",
    "badges": [],
    "serviceType": "Cloud AI agent platform",
    "installNeeded": false,
    "actionLabel": "View resource",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.795Z",
      "summary": "Start-free advertised; API allowance and generic inference access not established.",
      "sources": [
        "https://foundable.com/",
        "https://foundable.com/r/7R77XQ2",
        "https://foundable.com/api/status",
        "https://foundable.com/assets/index-kkr07elh.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:52.795Z",
      "terms": "Start-free advertised; API allowance and generic inference access not established.",
      "sources": [
        "https://foundable.com/",
        "https://foundable.com/r/7R77XQ2",
        "https://foundable.com/api/status",
        "https://foundable.com/assets/index-kkr07elh.js"
      ]
    }
  },
  {
    "id": "zcode",
    "name": "ZCode",
    "url": "https://zcode.z.ai/invite/H8LA24X9",
    "logo": "assets/zcode-logo.ico",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-20",
    "rank": 3,
    "kind": "coding-app",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "glm-5.3"
    ],
    "modelsNote": null,
    "blurb": "Official GLM-5.3 coding application; paid GLM coding plans; free signup credit amount unconfirmed.",
    "offer": "Official GLM-5.3 coding application; paid GLM coding plans; free signup credit amount unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "actionLabel": "Install",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.815Z",
      "summary": "Official GLM-5.3 coding application; paid GLM coding plans; free signup credit amount unconfirmed.",
      "sources": [
        "https://zcode.z.ai/",
        "https://zcode.z.ai/invite/H8LA24X9",
        "https://zcode.z.ai/api/status",
        "https://zcode.z.ai/en",
        "https://zcode.z.ai/en/docs"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:52.815Z",
      "terms": "Official GLM-5.3 coding application; paid GLM coding plans; free signup credit amount unconfirmed.",
      "sources": [
        "https://zcode.z.ai/",
        "https://zcode.z.ai/invite/H8LA24X9",
        "https://zcode.z.ai/api/status",
        "https://zcode.z.ai/en",
        "https://zcode.z.ai/en/docs"
      ]
    },
    "docsUrl": "https://zcode.z.ai/"
  },
  {
    "id": "museai",
    "name": "MuseAI",
    "url": "https://muse.ai/join",
    "logo": "assets/museai-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-20",
    "rank": 2,
    "kind": "unknown",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Current domain describes a personal AI agent and cloud computer, branded as from Meta. Old 1-billion-token invite offer unsubstantiated.",
    "offer": "Current domain describes a personal AI agent and cloud computer, branded as from Meta. Old 1-billion-token invite offer unsubstantiated.",
    "guide": null,
    "featured": false,
    "directorySection": "Cloud AI apps / resources",
    "badges": [],
    "serviceType": "Cloud AI agent platform",
    "installNeeded": false,
    "actionLabel": "View resource",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.835Z",
      "summary": "Current domain describes a personal AI agent and cloud computer, branded as from Meta. Old 1-billion-token invite offer unsubstantiated.",
      "sources": [
        "https://muse.ai/",
        "https://muse.ai/join",
        "https://muse.ai/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:52.835Z",
      "terms": "Current domain describes a personal AI agent and cloud computer, branded as from Meta. Old 1-billion-token invite offer unsubstantiated.",
      "sources": [
        "https://muse.ai/",
        "https://muse.ai/join",
        "https://muse.ai/api/status"
      ]
    }
  },
  {
    "id": "agentrouter",
    "name": "AgentRouter",
    "url": "https://agentrouter.org/register?aff=1TUW",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-09-11",
    "rank": null,
    "featured": true,
    "kind": "newapi-gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gpt-6-astra",
      "gpt-6.1-sol",
      "gpt-5.6-sol"
    ],
    "modelsNote": null,
    "blurb": "Coding access to GPT Astra, Sol and 5.6. Daily Astra supply is limited; provider coding-client restrictions apply.",
    "offer": "GPT Astra supply opens daily at 10:00 Manila, while supply lasts.",
    "guide": null,
    "directorySection": "Pinned",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.856Z",
      "summary": "Free coding access; GPT Astra supply released daily at 10:00 Beijing time until exhausted. Coding-client restrictions apply.",
      "sources": [
        "https://agentrouter.org/",
        "https://agentrouter.org/register?aff=1TUW",
        "https://agentrouter.org/api/status",
        "https://agentrouter.org/api/pricing",
        "https://agentrouter.org/docs/index.html",
        "https://agentrouter.org/assets/index-CSgceqDE.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:52.856Z",
      "terms": "Free coding access; GPT Astra supply released daily at 10:00 Beijing time until exhausted. Coding-client restrictions apply.",
      "sources": [
        "https://agentrouter.org/",
        "https://agentrouter.org/register?aff=1TUW",
        "https://agentrouter.org/api/status",
        "https://agentrouter.org/api/pricing",
        "https://agentrouter.org/docs/index.html",
        "https://agentrouter.org/assets/index-CSgceqDE.js"
      ]
    }
  },
  {
    "id": "bluesminds",
    "name": "Bluesminds",
    "url": "https://api.bluesminds.com/sign-up?aff=7T6I",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-10-01",
    "rank": 3,
    "kind": "newapi-gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "nvidia/ising-calibration-1.5-31b",
      "meta/llama-3.2-11b-vision-instruct",
      "nvidia/nemotron-3-ultra-550b-a55b",
      "meta/muse-glimmer-30b",
      "nvidia/nemotron-3-nano-omni-30b-a3b-reasoning",
      "nvidia/riva-translate-4b-instruct-v1.1",
      "openai/gpt-oss-20b",
      "nvidia/llama-3.1-nemotron-safety-guard-8b-v3",
      "nvidia/nemotron-3.5-lightning-30b-a3b",
      "moonshotai/kimi-k3",
      "nvidia/nemotron-3.5-content-safety",
      "google/diffusiongemma-26b-a4b-it",
      "nvidia/riva-translate-4b-instruct-v2"
    ],
    "modelsNote": null,
    "blurb": "Public catalog has 36 entries; directory's generic free claim lacks quantified current terms.",
    "offer": "Public catalog has 36 entries; directory's generic free claim lacks quantified current terms.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:52.879Z",
      "summary": "Public catalog has 36 entries; directory's generic free claim lacks quantified current terms.",
      "sources": [
        "https://api.bluesminds.com/",
        "https://api.bluesminds.com/sign-up?aff=7T6I",
        "https://api.bluesminds.com/api/status",
        "https://api.bluesminds.com/api/pricing",
        "https://api.bluesminds.com/static/js/vendor-ui-primitives.1379b0ed86.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "docsUrl": "setup.html"
  },
  {
    "id": "emtf",
    "name": "EMTF",
    "url": "https://emtf.aipm9527.site/sign-up?aff=EAWX",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-09-10",
    "rank": 9,
    "kind": "newapi-gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-4-7",
      "gpt-5.6-terra",
      "gpt-6-luna",
      "claude-opus-4-6",
      "claude-fable-5-1",
      "gpt-5.6-sol",
      "gpt-6.1-sol",
      "claude-opus-5-5",
      "gpt-6-astra",
      "claude-opus-4-5",
      "claude-fable-5-2",
      "claude-sonnet-5",
      "gpt-6-sol",
      "claude-opus-5",
      "claude-opus-4-8",
      "claude-sonnet-5-5",
      "claude-fable-5"
    ],
    "modelsNote": "Provider-listed catalog IDs; model identity and inference have not been verified.",
    "blurb": "Moved to emtf.aipm9527.site. Seventeen priced catalog entries; current free allowance unconfirmed.",
    "offer": "GitHub/LinuxDO signup configured; password signup and check-in disabled. An older referral announcement does not establish a current free grant.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [
      "Migrated",
      "Referral",
      "Free allowance unconfirmed"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-17T12:31:53.464Z",
      "summary": "Old domain explicitly publishes migration to emtf.aipm9527.site. New signup/status/catalog reachable; 17 priced model IDs, GitHub/LinuxDO enabled and password signup/check-in disabled.",
      "sources": [
        "https://emtf.aipm9527.online/",
        "https://emtf.aipm9527.site/",
        "https://emtf.aipm9527.site/sign-up?aff=EAWX",
        "https://emtf.aipm9527.site/api/status",
        "https://emtf.aipm9527.site/api/pricing",
        "https://emtf.aipm9527.site/api/notice"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Old domain publishes the move to emtf.aipm9527.site; current free allowance unconfirmed.",
    "softwareNote": "Same software: New API / One API",
    "updatedAt": "2026-11-17"
  },
  {
    "id": "freemodel",
    "name": "FreeModel.dev",
    "url": "https://freemodel.dev/invite/FRE-95523c52",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-10-04",
    "rank": 10,
    "kind": "newapi-gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "No public model IDs established from published plans.",
    "blurb": "Published Free plan has zero recurring allowance. Paid plans available; signup credit unconfirmed.",
    "offer": "The public Free plan lists zero five-hour and weekly limits. Pro through Power plans are priced; no signup credit is confirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [
      "Free plan: zero allowance"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-17T12:31:53.444Z",
      "summary": "Home/invitation shell reachable; /api/plans-public publishes Free plan limit5hCents 0 and limitWeekCents 0 plus priced plans. Generic New API endpoints are not evidence for this service.",
      "sources": [
        "https://freemodel.dev/",
        "https://freemodel.dev/invite/FRE-95523c52",
        "https://freemodel.dev/api/plans-public"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Published Free plan provides zero recurring allowance; signup credit unconfirmed.",
    "updatedAt": "2026-11-17"
  },
  {
    "id": "geminiapi",
    "name": "GeminiAPI",
    "url": "https://gemini-api.online/sign-up?aff=5eSA",
    "logo": "assets/gorouterlogo.png",
    "status": "review",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-09-30",
    "rank": 4,
    "kind": "newapi-gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gemini-3.8-flash-tiered"
    ],
    "modelsNote": "Provider-listed catalog IDs; model identity and inference have not been verified.",
    "blurb": "Provider still describes an experimental, unfinished service. Availability and free allowance need confirmation.",
    "offer": "One public catalog ID. GitHub signup and check-in configured; password signup disabled and check-in amount unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Needs review",
    "badges": [
      "Experimental",
      "GitHub signup"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-17T12:31:53.449Z",
      "summary": "Signup/status/catalog reachable; one catalog ID, GitHub enabled, password signup disabled and check-in enabled. Experimental/unfinished announcement remains published.",
      "sources": [
        "https://gemini-api.online/",
        "https://gemini-api.online/sign-up?aff=5eSA",
        "https://gemini-api.online/api/status",
        "https://gemini-api.online/api/pricing",
        "https://gemini-api.online/api/notice"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Public announcement still calls the service experimental and unfinished; availability and free allowance need confirmation.",
    "softwareNote": "Same software: New API / One API",
    "updatedAt": "2026-11-17"
  },
  {
    "id": "justdowork",
    "name": "JustDoWork",
    "url": "https://api.justwoker.icu/sign-up?aff=8OUO",
    "logo": "assets/gorouterlogo.png",
    "status": "off",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-08-22",
    "rank": 10,
    "statusNote": "Home and exact signup timed out; existing maintainer disable remains authoritative.",
    "kind": "newapi-gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Home and exact signup timed out; existing maintainer disable remains authoritative.",
    "offer": "Home and exact signup timed out; existing maintainer disable remains authoritative.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:54.343Z",
      "summary": "Home and exact signup timed out; existing maintainer disable remains authoritative.",
      "sources": [
        "https://api.justwoker.icu/",
        "https://api.justwoker.icu/sign-up?aff=8OUO",
        "https://api.justwoker.icu/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "kktoken",
    "name": "KKToken",
    "url": "https://kktoken.cc/sign-up?aff=J11c",
    "logo": "assets/gorouterlogo.png",
    "status": "off",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-09-10",
    "rank": 11,
    "statusNote": "Home/signup/status respond, but no nonempty public catalog observed; prior maintainer disable remains.",
    "kind": "newapi-gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Home/signup/status respond, but no nonempty public catalog observed; prior maintainer disable remains.",
    "offer": "Home/signup/status respond, but no nonempty public catalog observed; prior maintainer disable remains.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:54.477Z",
      "summary": "Home/signup/status respond, but no nonempty public catalog observed; prior maintainer disable remains.",
      "sources": [
        "https://kktoken.cc/",
        "https://kktoken.cc/sign-up?aff=J11c",
        "https://kktoken.cc/api/status",
        "https://kktoken.cc/api/pricing",
        "https://kktoken.cc/static/js/vendor-ui-primitives.b17b3046c5.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "seekai",
    "name": "SeekAI",
    "url": "https://seekai.cc/sign-up?aff=kwMe",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-09-10",
    "returnedAt": "2026-12-10",
    "rank": 14,
    "kind": "newapi-gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Hosted AI API gateway with email registration and GitHub sign-in.",
    "offer": "Sign in to view pricing. Free allowance is unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Back",
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-10T04:46:59.362Z",
      "summary": "Signup and public status return HTTP 200. Email registration and GitHub sign-in are enabled. Pricing requires authentication, and the free allowance is unconfirmed.",
      "sources": [
        "https://seekai.cc/",
        "https://seekai.cc/sign-up?aff=kwMe",
        "https://seekai.cc/api/status",
        "https://seekai.cc/api/pricing"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "aerolink",
    "name": "Aerolink",
    "url": "https://aerolink.lat/register?ref=UDGR15Y",
    "logo": "assets/aerolink-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 8,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "INR-priced plans and rolling five-hour/weekly limits; current free allowance unconfirmed.",
    "offer": "INR-priced plans and rolling five-hour/weekly limits; current free allowance unconfirmed.",
    "guide": "https://aerolink-ai.vercel.app/",
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:54.635Z",
      "summary": "INR-priced plans and rolling five-hour/weekly limits; current free allowance unconfirmed.",
      "sources": [
        "https://aerolink.lat/",
        "https://aerolink.lat/register?ref=UDGR15Y",
        "https://aerolink.lat/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:54.635Z",
      "terms": "INR-priced plans and rolling five-hour/weekly limits; current free allowance unconfirmed.",
      "sources": [
        "https://aerolink.lat/",
        "https://aerolink.lat/register?ref=UDGR15Y",
        "https://aerolink.lat/api/status"
      ]
    }
  },
  {
    "id": "apimaster",
    "name": "APIMaster",
    "url": "https://apimaster.ai/register?ref=h6afp666",
    "logo": "assets/apimaster-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 1,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gpt-5.4",
      "gpt-5.5",
      "claude-sonnet-4.6",
      "claude-opus-4.7",
      "claude-opus-4.8",
      "claude-fable-5",
      "deepseek-v4-flash",
      "deepseek-v4-pro"
    ],
    "modelsNote": null,
    "blurb": "Pay-as-you-go API routes; text/image/video/audio/embedding catalog; current free allowance unconfirmed.",
    "offer": "Pay-as-you-go API routes; text/image/video/audio/embedding catalog; current free allowance unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:54.660Z",
      "summary": "Pay-as-you-go API routes; text/image/video/audio/embedding catalog; current free allowance unconfirmed.",
      "sources": [
        "https://apimaster.ai/",
        "https://apimaster.ai/register?ref=h6afp666",
        "https://apimaster.ai/api/status",
        "https://apimaster.ai/api/pricing"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:54.660Z",
      "terms": "Pay-as-you-go API routes; text/image/video/audio/embedding catalog; current free allowance unconfirmed.",
      "sources": [
        "https://apimaster.ai/",
        "https://apimaster.ai/register?ref=h6afp666",
        "https://apimaster.ai/api/status",
        "https://apimaster.ai/api/pricing"
      ]
    }
  },
  {
    "id": "artbloom",
    "name": "ArtBloom",
    "url": "https://api.artbloom.tech/signup?ref=EQJPJADV5U",
    "logo": "assets/artbloom-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-29",
    "updatedAt": "2026-12-14",
    "rank": 20,
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-sonnet-5-5",
      "gpt-6.1-sol"
    ],
    "modelsNote": null,
    "blurb": "ArtBloom is disabled in this directory.",
    "offer": "",
    "guide": "setup.html#artbloom",
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:54.692Z",
      "summary": "$10 signup credit; no card. OpenAI-compatible, Anthropic models translated. Current model page lists two models.",
      "sources": [
        "https://api.artbloom.tech/",
        "https://api.artbloom.tech/signup?ref=EQJPJADV5U",
        "https://api.artbloom.tech/api/status",
        "https://api.artbloom.tech/models"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:54.692Z",
      "terms": "$10 signup credit; no card. OpenAI-compatible, Anthropic models translated. Current model page lists two models.",
      "sources": [
        "https://api.artbloom.tech/",
        "https://api.artbloom.tech/signup?ref=EQJPJADV5U",
        "https://api.artbloom.tech/api/status",
        "https://api.artbloom.tech/models"
      ]
    },
    "docsUrl": "setup.html#artbloom"
  },
  {
    "id": "ashna",
    "name": "Ashna",
    "url": "https://app.ashna.ai/signup?referral_code=44A7OJ",
    "logo": "assets/ashna-logo.webp",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-30",
    "rank": 1,
    "statusNote": "Home/signup respond, but current title describes an assistant/no-code agent platform; old API/free claim unverified.",
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Home/signup respond, but current title describes an assistant/no-code agent platform; old API/free claim unverified.",
    "offer": "Home/signup respond, but current title describes an assistant/no-code agent platform; old API/free claim unverified.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Cloud AI agent platform",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:54.797Z",
      "summary": "Home/signup respond, but current title describes an assistant/no-code agent platform; old API/free claim unverified.",
      "sources": [
        "https://app.ashna.ai/",
        "https://app.ashna.ai/signup?referral_code=44A7OJ",
        "https://app.ashna.ai/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "bearlab",
    "name": "Bearlab",
    "url": "https://bearlab.ai/sign-up?aff=nIHI",
    "logo": "assets/bearlab-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-10",
    "rank": 2,
    "statusNote": "HTTP 403 managed challenge; earlier sign-in failure is recorded in directory, not reproduced in this audit.",
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "HTTP 403 managed challenge; earlier sign-in failure is recorded in directory, not reproduced in this audit.",
    "offer": "HTTP 403 managed challenge; earlier sign-in failure is recorded in directory, not reproduced in this audit.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.056Z",
      "summary": "HTTP 403 managed challenge; earlier sign-in failure is recorded in directory, not reproduced in this audit.",
      "sources": [
        "https://bearlab.ai/",
        "https://bearlab.ai/sign-up?aff=nIHI",
        "https://bearlab.ai/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "budsai",
    "name": "Buds AI",
    "url": "https://apichat.budsin.dev/sign-up?aff=cmuD",
    "logo": "assets/budsai-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 19,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "Catalog unavailable during the observed outage.",
    "blurb": "Home and signup return HTTP 530, Cloudflare Tunnel error 1033. Signup disabled in this directory.",
    "offer": "Current signup and offer unavailable during the observed tunnel outage.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [
      "Tunnel unavailable"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-17T12:31:53.451Z",
      "summary": "All five tested public endpoints return HTTP 530 with Cloudflare Tunnel error 1033.",
      "sources": [
        "https://apichat.budsin.dev/",
        "https://apichat.budsin.dev/sign-up?aff=cmuD",
        "https://apichat.budsin.dev/api/status",
        "https://apichat.budsin.dev/api/pricing",
        "https://apichat.budsin.dev/api/notice"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Home, signup, status, pricing and notice return HTTP 530 (Cloudflare Tunnel error 1033).",
    "updatedAt": "2026-11-17"
  },
  {
    "id": "cleanapis",
    "name": "Clean APIs",
    "url": "https://cleanapis.com/?ref=CCZAVK6S",
    "logo": "assets/cleanapis-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-04",
    "rank": 4,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": true,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-4.8",
      "gpt-5.6-luna",
      "deepseek-v4-flash-0731",
      "deepseek-v4-pro-0813",
      "qwen3.8-27b"
    ],
    "modelsNote": null,
    "blurb": "0.5M tokens/month free, no card; 33 models advertised. Paid starter is 50M tokens for $3.50/month.",
    "offer": "0.5M tokens/month free, no card; 33 models advertised. Paid starter is 50M tokens for $3.50/month.",
    "guide": null,
    "featured": false,
    "directorySection": "Recurring free offers",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.169Z",
      "summary": "0.5M tokens/month free, no card; 33 models advertised. Paid starter is 50M tokens for $3.50/month.",
      "sources": [
        "https://cleanapis.com/",
        "https://cleanapis.com/?ref=CCZAVK6S",
        "https://cleanapis.com/api/status",
        "https://cleanapis.com/build/assets/app-o_W20pGZ.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:55.169Z",
      "terms": "0.5M tokens/month free, no card; 33 models advertised. Paid starter is 50M tokens for $3.50/month.",
      "sources": [
        "https://cleanapis.com/",
        "https://cleanapis.com/?ref=CCZAVK6S",
        "https://cleanapis.com/api/status",
        "https://cleanapis.com/build/assets/app-o_W20pGZ.js"
      ]
    }
  },
  {
    "id": "codecraft",
    "name": "CodeCraft",
    "url": "https://codecraftapi.com/?ref=CCVPMTGK",
    "logo": "assets/codecraft-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-04",
    "rank": 3,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": true,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-4.8",
      "gpt-5.6-luna",
      "deepseek-v4-flash-0731",
      "deepseek-v4-pro-0813",
      "qwen3.8-27b"
    ],
    "modelsNote": null,
    "blurb": "0.5M tokens/month free, no card; 33 models advertised. Paid basic is 100M tokens for $3.50/month.",
    "offer": "0.5M tokens/month free, no card; 33 models advertised. Paid basic is 100M tokens for $3.50/month.",
    "guide": null,
    "featured": false,
    "directorySection": "Recurring free offers",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.223Z",
      "summary": "0.5M tokens/month free, no card; 33 models advertised. Paid basic is 100M tokens for $3.50/month.",
      "sources": [
        "https://codecraftapi.com/",
        "https://codecraftapi.com/?ref=CCVPMTGK",
        "https://codecraftapi.com/api/status",
        "https://codecraftapi.com/build/assets/app-BEH-gbRu.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:55.223Z",
      "terms": "0.5M tokens/month free, no card; 33 models advertised. Paid basic is 100M tokens for $3.50/month.",
      "sources": [
        "https://codecraftapi.com/",
        "https://codecraftapi.com/?ref=CCVPMTGK",
        "https://codecraftapi.com/api/status",
        "https://codecraftapi.com/build/assets/app-BEH-gbRu.js"
      ]
    }
  },
  {
    "id": "codexrelay",
    "name": "Codex-Relay",
    "url": "https://codex-relay.codes/register?aff=NthU",
    "logo": "assets/codexrelay-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-11",
    "rank": 4,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "53 public catalog entries; free terms unconfirmed; site brands itself Relay.",
    "offer": "53 public catalog entries; free terms unconfirmed; site brands itself Relay.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.334Z",
      "summary": "53 public catalog entries; free terms unconfirmed; site brands itself Relay.",
      "sources": [
        "https://codex-relay.codes/",
        "https://codex-relay.codes/register?aff=NthU",
        "https://codex-relay.codes/api/status",
        "https://codex-relay.codes/api/pricing",
        "https://codex-relay.codes/config.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "directrouter",
    "name": "DirectRouter",
    "url": "https://directrouter.pages.dev/?ref=REF_82fa33b7",
    "logo": "assets/directrouter-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-02",
    "rank": 3,
    "statusNote": "URL currently serves ireze branding, but uses different bundles from ireze.site; prior Discord auth failure remains recorded.",
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "URL currently serves ireze branding, but uses different bundles from ireze.site; prior Discord auth failure remains recorded.",
    "offer": "URL currently serves ireze branding, but uses different bundles from ireze.site; prior Discord auth failure remains recorded.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.515Z",
      "summary": "URL currently serves ireze branding, but uses different bundles from ireze.site; prior Discord auth failure remains recorded.",
      "sources": [
        "https://directrouter.pages.dev/",
        "https://directrouter.pages.dev/?ref=REF_82fa33b7",
        "https://directrouter.pages.dev/api/status",
        "https://ireze.site/",
        "https://directrouter.pages.dev/static/purify.min.js"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "flushai",
    "name": "FlushAPI",
    "url": "https://flushapi.fun/sign-up?aff=WT1s",
    "logo": "assets/flushai-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 5,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "FlushAPI branding; seven public catalog entries and check-in enabled, amount unconfirmed.",
    "offer": "FlushAPI branding; seven public catalog entries and check-in enabled, amount unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.705Z",
      "summary": "FlushAPI branding; seven public catalog entries and check-in enabled, amount unconfirmed.",
      "sources": [
        "https://flushapi.fun/",
        "https://flushapi.fun/sign-up?aff=WT1s",
        "https://flushapi.fun/api/status",
        "https://flushapi.fun/api/pricing",
        "https://flushapi.fun/static/js/vendor-ui-primitives.9c82a068e9.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:55.705Z",
      "terms": "FlushAPI branding; seven public catalog entries and check-in enabled, amount unconfirmed.",
      "sources": [
        "https://flushapi.fun/",
        "https://flushapi.fun/sign-up?aff=WT1s",
        "https://flushapi.fun/api/status",
        "https://flushapi.fun/api/pricing",
        "https://flushapi.fun/static/js/vendor-ui-primitives.9c82a068e9.js"
      ]
    }
  },
  {
    "id": "freemodelin",
    "name": "FreeModel.in",
    "url": "https://freemodel.in/register?ref=FM-9B017E",
    "logo": "assets/freemodel-in-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-10",
    "rank": 1,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": true,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-4.8",
      "gpt-5.6-luna",
      "deepseek-v4-flash-0731",
      "deepseek-v4-pro-0813",
      "qwen3.8-27b"
    ],
    "modelsNote": "31 AI models on sign-up",
    "blurb": "1M tokens/month free, no card; 29 models advertised; plans start $1.20.",
    "offer": "1M tokens/month free, no card; 29 models advertised; plans start $1.20.",
    "guide": null,
    "featured": false,
    "directorySection": "Recurring free offers",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.768Z",
      "summary": "1M tokens/month free, no card; 29 models advertised; plans start $1.20.",
      "sources": [
        "https://freemodel.in/",
        "https://freemodel.in/register?ref=FM-9B017E",
        "https://freemodel.in/api/status",
        "https://freemodel.in/assets/fm/fm.js?v=13"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:55.768Z",
      "terms": "1M tokens/month free, no card; 29 models advertised; plans start $1.20.",
      "sources": [
        "https://freemodel.in/",
        "https://freemodel.in/register?ref=FM-9B017E",
        "https://freemodel.in/api/status",
        "https://freemodel.in/assets/fm/fm.js?v=13"
      ]
    }
  },
  {
    "id": "geaix",
    "name": "Geaix",
    "url": "https://geaix.com/signup?ref=habibjaudi-5618",
    "logo": "assets/geaix-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-02",
    "rank": 4,
    "statusNote": "Home and signup connections failed; maintainer already disabled.",
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Home and signup connections failed; maintainer already disabled.",
    "offer": "Home and signup connections failed; maintainer already disabled.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.843Z",
      "summary": "Home and signup connections failed; maintainer already disabled.",
      "sources": [
        "https://geaix.com/",
        "https://geaix.com/signup?ref=habibjaudi-5618",
        "https://geaix.com/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "helyx",
    "name": "Helyx",
    "url": "https://helyxai.space/signup.php?ref=HX-639DFE",
    "logo": "assets/helyx-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 6,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-5",
      "deepseek-v4-flash",
      "deepseek-v4-pro",
      "gemini-3.1-flash-lite",
      "gemma-4-31b-it"
    ],
    "modelsNote": null,
    "blurb": "$10 signup credit, no card; then prepaid pay-as-you-go. 50+ models advertised.",
    "offer": "$10 signup credit, no card; then prepaid pay-as-you-go. 50+ models advertised.",
    "guide": "https://helyx-ai.vercel.app/?fbclid=IwY2xjawUoYpdleHRuA2FlbQIxMABwZG9mBWJyaWQRMTJNT1dhejNZZjVQSTJjNjRzcnRjBmFwcF9pZBAyMjIwMzkxNzg4MjAwODkyAAEeOow8VZ9mY3y2BXQeNmpQWzPCp_TijZ6E31LPiL8Y9gdM1yIqogT045YjLrE_aem_zrtj03yTqT_4s9xaN7kq-g",
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:55.945Z",
      "summary": "$10 signup credit, no card; then prepaid pay-as-you-go. 50+ models advertised.",
      "sources": [
        "https://helyxai.space/",
        "https://helyxai.space/signup.php?ref=HX-639DFE",
        "https://helyxai.space/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Disabled at the owner?s request; historical offer retained."
  },
  {
    "id": "ireze",
    "name": "Ireze",
    "url": "https://ireze.site/?ref=REF_82fa33b7",
    "logo": "assets/ireze-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-10",
    "rank": 1,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "free-tier",
    "noCard": true,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-5-5",
      "claude-opus-5",
      "gpt-6-astra",
      "gemini-3.7-flash",
      "glm-5.3-flash-online"
    ],
    "modelsNote": null,
    "blurb": "4M daily credits advertised; Discord login and no card; OpenAI and Anthropic compatibility claimed.",
    "offer": "4M daily credits advertised; Discord login and no card; OpenAI and Anthropic compatibility claimed.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.155Z",
      "summary": "4M daily credits advertised; Discord login and no card; OpenAI and Anthropic compatibility claimed.",
      "sources": [
        "https://ireze.site/",
        "https://ireze.site/?ref=REF_82fa33b7",
        "https://ireze.site/api/status",
        "https://ireze.site/assets/theme.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:56.155Z",
      "terms": "4M daily credits advertised; Discord login and no card; OpenAI and Anthropic compatibility claimed.",
      "sources": [
        "https://ireze.site/",
        "https://ireze.site/?ref=REF_82fa33b7",
        "https://ireze.site/api/status",
        "https://ireze.site/assets/theme.js"
      ]
    }
  },
  {
    "id": "jasper",
    "name": "Jasper",
    "url": "https://api.yjs.im/sign-up?aff=vPDI",
    "logo": "assets/jasperai-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 9,
    "statusNote": "Public status and 112 catalog entries reachable. Nov 9 notice says Free and unlimited groups removed Nov 10; older daily group notice may refer to a different group.",
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "deepseek-v4.1-flash",
      "claude-opus-4-8",
      "glm-5.3-flash",
      "gemini-3-pro"
    ],
    "modelsNote": null,
    "blurb": "Public status and 112 catalog entries reachable. Nov 9 notice says Free and unlimited groups removed Nov 10; older daily group notice may refer to a different group.",
    "offer": "Public status and 112 catalog entries reachable. Nov 9 notice says Free and unlimited groups removed Nov 10; older daily group notice may refer to a different group.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.306Z",
      "summary": "Public status and 112 catalog entries reachable. Nov 9 notice says Free and unlimited groups removed Nov 10; older daily group notice may refer to a different group.",
      "sources": [
        "https://api.yjs.im/",
        "https://api.yjs.im/sign-up?aff=vPDI",
        "https://api.yjs.im/api/status",
        "https://api.yjs.im/api/pricing",
        "https://api.yjs.im/static/js/vendor-ui-primitives.cddc2a93e8.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "llmsrelay",
    "name": "LLMsRelay",
    "url": "https://llmsrelay.com/auth?mode=signup&lang=en&ref=1090EF6E076D",
    "logo": "assets/llmsrelay-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-30",
    "rank": 1,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [
      "claude-opus-5-5",
      "claude-opus-5",
      "claude-fable-5-1",
      "claude-fable-5",
      "claude-opus-4.8",
      "claude-opus-4.7",
      "claude-opus-4.6",
      "claude-sonnet-5",
      "claude-sonnet-4.6",
      "claude-haiku-4.5"
    ],
    "modelsNote": null,
    "blurb": "$2.50 test usage after registration. Earn $10 is a separate activity, not signup credit. Paid usage packs.",
    "offer": "$2.50 test usage after registration. Earn $10 is a separate activity, not signup credit. Paid usage packs.",
    "guide": null,
    "featured": false,
    "directorySection": "Signup credits",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.369Z",
      "summary": "$2.50 test usage after registration. Earn $10 is a separate activity, not signup credit. Paid usage packs.",
      "sources": [
        "https://llmsrelay.com/",
        "https://llmsrelay.com/auth?mode=signup&lang=en&ref=1090EF6E076D",
        "https://llmsrelay.com/api/status",
        "https://llmsrelay.com/assets/index-7PaylJEd.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:56.369Z",
      "terms": "$2.50 test usage after registration. Earn $10 is a separate activity, not signup credit. Paid usage packs.",
      "sources": [
        "https://llmsrelay.com/",
        "https://llmsrelay.com/auth?mode=signup&lang=en&ref=1090EF6E076D",
        "https://llmsrelay.com/api/status",
        "https://llmsrelay.com/assets/index-7PaylJEd.js"
      ]
    }
  },
  {
    "id": "lmzero",
    "name": "LM0",
    "url": "https://17.wtf/register?affilate_id=lm04b9cb1a22d",
    "logo": "assets/lmzero-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-30",
    "rank": 5,
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "LM0 branding: free models available, paid credits $1.50 per 5M advertised; exact free quota unconfirmed.",
    "offer": "LM0 branding: free models available, paid credits $1.50 per 5M advertised; exact free quota unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.472Z",
      "summary": "LM0 branding: free models available, paid credits $1.50 per 5M advertised; exact free quota unconfirmed.",
      "sources": [
        "https://17.wtf/",
        "https://17.wtf/register?affilate_id=lm04b9cb1a22d",
        "https://17.wtf/api/status",
        "https://17.wtf/docs"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:56.472Z",
      "terms": "LM0 branding: free models available, paid credits $1.50 per 5M advertised; exact free quota unconfirmed.",
      "sources": [
        "https://17.wtf/",
        "https://17.wtf/register?affilate_id=lm04b9cb1a22d",
        "https://17.wtf/api/status",
        "https://17.wtf/docs"
      ]
    }
  },
  {
    "id": "localai",
    "name": "local.ai",
    "url": "https://local.ai/tsmhabib03/invite",
    "logo": "assets/localai-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 3,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": true,
    "models": [],
    "modelsNote": null,
    "blurb": "Current site is independent local-AI benchmarks; no generic hosted inference/key offer established.",
    "offer": "Current site is independent local-AI benchmarks; no generic hosted inference/key offer established.",
    "guide": null,
    "featured": false,
    "directorySection": "Cloud AI apps / resources",
    "badges": [],
    "serviceType": "Benchmark / resource directory",
    "installNeeded": false,
    "actionLabel": "View resource",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.546Z",
      "summary": "Current site is independent local-AI benchmarks; no generic hosted inference/key offer established.",
      "sources": [
        "https://local.ai/",
        "https://local.ai/tsmhabib03/invite",
        "https://local.ai/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:56.546Z",
      "terms": "Current site is independent local-AI benchmarks; no generic hosted inference/key offer established.",
      "sources": [
        "https://local.ai/",
        "https://local.ai/tsmhabib03/invite",
        "https://local.ai/api/status"
      ]
    }
  },
  {
    "id": "marsai",
    "name": "MarsAI",
    "url": "https://marsai.click/ref=32E2A526C7",
    "logo": "assets/marsai-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-11",
    "rank": 6,
    "kind": "terminal-agent",
    "protocol": [],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [
      "claude-sonnet-5",
      "claude-opus-5",
      "claude-opus-5-5",
      "claude-opus-4-8",
      "claude-opus-4-7",
      "claude-sonnet-4-6",
      "gemini-3.8-flash-free",
      "glm-4.7-flash-free",
      "qwen3.8-27b-free",
      "llama-3.2-11b-vision-free"
    ],
    "modelsNote": null,
    "blurb": "Mars CLI lets you edit files and run commands in your terminal. Sign in with your MarsAI account.",
    "offer": "5M credits after Discord and Telegram verification, expire in seven days; free-model tier advertises 30 RPM and 200 requests/day.",
    "guide": null,
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-14T10:07:00Z",
      "summary": "Mars CLI lets you edit files and run commands in your terminal. Sign in with your MarsAI account. Signup terms were last reviewed on November 16, 2026.",
      "sources": [
        "https://marsai.click/cli",
        "https://marsai.click/",
        "https://marsai.click/ref=32E2A526C7",
        "https://marsai.click/api/status",
        "https://marsai.click/assets/app.js?v=1791904832"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:56.747Z",
      "terms": "5M credits after Discord and Telegram verification, expire in seven days; free-model tier advertises 30 RPM and 200 requests/day.",
      "sources": [
        "https://marsai.click/",
        "https://marsai.click/ref=32E2A526C7",
        "https://marsai.click/api/status",
        "https://marsai.click/assets/app.js?v=1791904832"
      ]
    },
    "updatedAt": "2026-12-14",
    "docsUrl": "https://marsai.click/cli"
  },
  {
    "id": "miarouter",
    "name": "MIA Router",
    "url": "https://www.miarouter.online/sign-up?aff=QDF2",
    "logo": "assets/miarouter-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 7,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Two public catalog entries; check-in enabled with no verified reward amount.",
    "offer": "Two public catalog entries; check-in enabled with no verified reward amount.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.795Z",
      "summary": "Two public catalog entries; check-in enabled with no verified reward amount.",
      "sources": [
        "https://www.miarouter.online/",
        "https://www.miarouter.online/sign-up?aff=QDF2",
        "https://www.miarouter.online/api/status",
        "https://www.miarouter.online/api/pricing",
        "https://www.miarouter.online/static/js/vendor-ui-primitives.fb2741f3b8.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "docsUrl": "setup.html"
  },
  {
    "id": "omnirush",
    "name": "OmniRush",
    "url": "https://omnirush.ai/console?ref=CN44FH8H",
    "logo": "assets/omnirush-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 5,
    "kind": "coding-agent",
    "protocol": [],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Free desktop/CLI coding agent; GitHub account at least seven days old for signup approval. Exact guaranteed quota unconfirmed.",
    "offer": "Free desktop/CLI coding agent; GitHub account at least seven days old for signup approval. Exact guaranteed quota unconfirmed.",
    "guide": "https://omnirush-ai.vercel.app/",
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [
      "Unverified"
    ],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "actionLabel": "Install",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.833Z",
      "summary": "Free desktop/CLI coding agent; GitHub account at least seven days old for signup approval. Exact guaranteed quota unconfirmed.",
      "sources": [
        "https://omnirush.ai/",
        "https://omnirush.ai/console?ref=CN44FH8H",
        "https://omnirush.ai/api/status",
        "https://omnirush.ai/docs",
        "https://api.github.com/repos/omnirush-ai/omnirush-gui",
        "https://omnirush.ai/assets/main-DOg1xX5v.js"
      ],
      "inference": "Not tested for inference"
    },
    "docsUrl": "https://omnirush.ai/docs"
  },
  {
    "id": "onomeo",
    "name": "Onomeo",
    "url": "https://onomeo.com/?ref=AC-TGXLHJ",
    "logo": "assets/onomeo-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-02",
    "rank": 13,
    "statusNote": "Paid models require top-up; earned trials apply only to selected web-chat models with limits.",
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gemini-3.8-flash",
      "gemini-3.5-flash",
      "glm-5.2",
      "glm-4.6",
      "deepseek-flash",
      "codestral-latest",
      "kimi-k3",
      "gpt-6-luna",
      "claude-haiku-4.5"
    ],
    "modelsNote": null,
    "blurb": "Paid models require top-up; earned trials apply only to selected web-chat models with limits.",
    "offer": "Paid models require top-up; earned trials apply only to selected web-chat models with limits.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway + web chat",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.876Z",
      "summary": "Paid models require top-up; earned trials apply only to selected web-chat models with limits.",
      "sources": [
        "https://onomeo.com/",
        "https://onomeo.com/?ref=AC-TGXLHJ",
        "https://onomeo.com/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "orbelis",
    "name": "Orbelis",
    "url": "https://nova.vcrauo.com/sign-up?aff=4gdi",
    "logo": "assets/nova-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 14,
    "statusNote": "137 public catalog entries. Provider notices describe account-pool instability and dedicated trial groups; broader free claim unconfirmed.",
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "137 public catalog entries. Provider notices describe account-pool instability and dedicated trial groups; broader free claim unconfirmed.",
    "offer": "137 public catalog entries. Provider notices describe account-pool instability and dedicated trial groups; broader free claim unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:56.941Z",
      "summary": "137 public catalog entries. Provider notices describe account-pool instability and dedicated trial groups; broader free claim unconfirmed.",
      "sources": [
        "https://nova.vcrauo.com/",
        "https://nova.vcrauo.com/sign-up?aff=4gdi",
        "https://nova.vcrauo.com/api/status",
        "https://nova.vcrauo.com/api/pricing",
        "https://nova.vcrauo.com/static/js/vendor-ui-primitives.3341a46af7.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "odyssey",
    "name": "Odyssey",
    "url": "https://odysseyapi.tech/invite/VGCJ8CKX",
    "logo": "assets/odyssey-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-11",
    "rank": 12,
    "statusNote": "Homepage now HTTP 200, exact stored invitation HTTP 404; prepaid gateway advertised.",
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": true,
    "models": [
      "anthropic/claude-sonnet-5",
      "anthropic/claude-fable-5",
      "openai/gpt-5.6-terra"
    ],
    "modelsNote": null,
    "blurb": "Homepage now HTTP 200, exact stored invitation HTTP 404; prepaid gateway advertised.",
    "offer": "Homepage now HTTP 200, exact stored invitation HTTP 404; prepaid gateway advertised.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:57.251Z",
      "summary": "Homepage now HTTP 200, exact stored invitation HTTP 404; prepaid gateway advertised.",
      "sources": [
        "https://odysseyapi.tech/",
        "https://odysseyapi.tech/invite/VGCJ8CKX",
        "https://odysseyapi.tech/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "orvapi",
    "name": "OrvAPI",
    "url": "https://www.orvapi.com/signup/?ref=7HHbyOCaqIvipIo-",
    "logo": "assets/orvapi-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 8,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "14-day trial after Telegram verification; published $2/four-hour and $12/week trial windows.",
    "offer": "14-day trial after Telegram verification; published $2/four-hour and $12/week trial windows.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:57.396Z",
      "summary": "14-day trial after Telegram verification; published $2/four-hour and $12/week trial windows.",
      "sources": [
        "https://www.orvapi.com/",
        "https://www.orvapi.com/signup/?ref=7HHbyOCaqIvipIo-",
        "https://www.orvapi.com/api/status",
        "https://www.orvapi.com/plan-offers.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:57.396Z",
      "terms": "14-day trial after Telegram verification; published $2/four-hour and $12/week trial windows.",
      "sources": [
        "https://www.orvapi.com/",
        "https://www.orvapi.com/signup/?ref=7HHbyOCaqIvipIo-",
        "https://www.orvapi.com/api/status",
        "https://www.orvapi.com/plan-offers.js"
      ]
    }
  },
  {
    "id": "selora",
    "name": "Selora",
    "url": "https://selora.lol/?ref=8924MT7V",
    "logo": "assets/selora-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-30",
    "rank": 9,
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "signup-credit",
    "noCard": true,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [
      "claude-opus-5-5",
      "claude-fable-5-1",
      "claude-fable-5",
      "claude-opus-5",
      "claude-sonnet-5",
      "claude-opus-4-8",
      "claude-opus-4-7",
      "claude-opus-4-6",
      "claude-haiku-4-5",
      "kimi-k3",
      "gpt-5.6-luna",
      "gpt-6-astra",
      "glm-5.3"
    ],
    "modelsNote": null,
    "blurb": "14-day Telegram-verified trial, no card; published $10/four-hour and $60/week caps. Some displayed model prices are inconsistent.",
    "offer": "14-day Telegram-verified trial, no card; published $10/four-hour and $60/week caps. Some displayed model prices are inconsistent.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:57.512Z",
      "summary": "14-day Telegram-verified trial, no card; published $10/four-hour and $60/week caps. Some displayed model prices are inconsistent.",
      "sources": [
        "https://selora.lol/",
        "https://selora.lol/?ref=8924MT7V",
        "https://selora.lol/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:57.512Z",
      "terms": "14-day Telegram-verified trial, no card; published $10/four-hour and $60/week caps. Some displayed model prices are inconsistent.",
      "sources": [
        "https://selora.lol/",
        "https://selora.lol/?ref=8924MT7V",
        "https://selora.lol/api/status"
      ]
    }
  },
  {
    "id": "synterolink",
    "name": "SynteroLink",
    "url": "https://synterolink.com/register?aff=3CS7RAKDGUVP",
    "logo": "assets/synterolink-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 9,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-fable-5",
      "claude-fable-5-1",
      "claude-opus-4-8",
      "claude-opus-4-7",
      "claude-opus-4-6-thinking",
      "claude-opus-4-6",
      "claude-opus-4-5",
      "claude-opus-4-1-20250805"
    ],
    "modelsNote": null,
    "blurb": "Sub2API frontend identified; registration page reachable; quantified free offer not established.",
    "offer": "Sub2API frontend identified; registration page reachable; quantified free offer not established.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:57.873Z",
      "summary": "Sub2API frontend identified; registration page reachable; quantified free offer not established.",
      "sources": [
        "https://synterolink.com/",
        "https://synterolink.com/register?aff=3CS7RAKDGUVP",
        "https://synterolink.com/api/status",
        "https://synterolink.com/assets/index-UKUePgI8.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: Sub2API"
  },
  {
    "id": "tokenbom",
    "name": "TokenBom",
    "url": "https://tokenbom.com/login?mode=register&invite=SSU-B9F0F214",
    "logo": "assets/tokenbom-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 1,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "First successful call unlocks starter credits; check-in rewards. Anonymous trials retired Nov 2026. Provider-earned credits not withdrawable.",
    "offer": "First successful call unlocks starter credits; check-in rewards. Anonymous trials retired Nov 2026. Provider-earned credits not withdrawable.",
    "guide": null,
    "featured": false,
    "directorySection": "Shared quota marketplace",
    "badges": [],
    "serviceType": "Shared quota marketplace",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:57.971Z",
      "summary": "First successful call unlocks starter credits; check-in rewards. Anonymous trials retired Nov 2026. Provider-earned credits not withdrawable.",
      "sources": [
        "https://tokenbom.com/",
        "https://tokenbom.com/login?mode=register&invite=SSU-B9F0F214",
        "https://tokenbom.com/api/status",
        "https://tokenbom.com/assets/index-DNmsL4qL.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:57.971Z",
      "terms": "First successful call unlocks starter credits; check-in rewards. Anonymous trials retired Nov 2026. Provider-earned credits not withdrawable.",
      "sources": [
        "https://tokenbom.com/",
        "https://tokenbom.com/login?mode=register&invite=SSU-B9F0F214",
        "https://tokenbom.com/api/status",
        "https://tokenbom.com/assets/index-DNmsL4qL.js"
      ]
    }
  },
  {
    "id": "tokenforge",
    "name": "Token Forge",
    "url": "https://tokenforge.ai.studio/sign-up?aff=qvmv",
    "logo": "assets/tokenforge-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 11,
    "kind": "gateway",
    "protocol": [
      "anthropic"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-5.5",
      "gpt-6-sol",
      "gpt-6-astra",
      "glm-5.3",
      "deepseek-v4-flash",
      "deepseek-v4-pro",
      "claude-opus-5",
      "qwen3.8-max",
      "claude-fable-5.1",
      "claude-sonnet-5.5",
      "kimi-k3"
    ],
    "modelsNote": "11 public model IDs; 12 pricing rows at the November 16 check. deepseek-v4-pro pricing describes a shared Flash upstream.",
    "blurb": "Text and tool requests through the Anthropic-compatible Messages route. Starter credit amount and grant conditions are not confirmed.",
    "offer": "Starter credit; amount, eligibility and expiry not confirmed.",
    "guide": "setup.html#tokenforge",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Starter credit (amount not confirmed)"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.044Z",
      "summary": "11 live /v1/models IDs, 12 public pricing entries; current free allowance unconfirmed. Primary docs use text/tool Anthropic Messages; no image/audio/embedding routes.",
      "sources": [
        "https://tokenforge.ai.studio/",
        "https://tokenforge.ai.studio/sign-up?aff=qvmv",
        "https://tokenforge.ai.studio/api/status",
        "https://tokenforge.ai.studio/v1/models",
        "https://tokenforge.ai.studio/api/trpc/public.modelPricing",
        "https://tokenforge-ai-two.vercel.app/",
        "https://tokenforge.ai.studio/assets/index-CwdBpNiT.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:58.044Z",
      "terms": "11 live /v1/models IDs, 12 public pricing entries; current free allowance unconfirmed. Primary docs use text/tool Anthropic Messages; no image/audio/embedding routes.",
      "sources": [
        "https://tokenforge.ai.studio/",
        "https://tokenforge.ai.studio/sign-up?aff=qvmv",
        "https://tokenforge.ai.studio/api/status",
        "https://tokenforge.ai.studio/v1/models",
        "https://tokenforge.ai.studio/api/trpc/public.modelPricing",
        "https://tokenforge-ai-two.vercel.app/",
        "https://tokenforge.ai.studio/assets/index-CwdBpNiT.js"
      ]
    },
    "docsUrl": "setup.html#tokenforge"
  },
  {
    "id": "tokenlayer",
    "name": "TokenLayer",
    "url": "https://tokenlayer.net/signup?ref=VMEETFKB",
    "logo": "assets/tokenlayer-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-12",
    "rank": 17,
    "statusNote": "Home advertises $5 signup credit; exact signup timed out. Prior quota-block status not retested with account.",
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gpt-5.4",
      "claude-sonnet-4-6"
    ],
    "modelsNote": null,
    "blurb": "Home advertises $5 signup credit; exact signup timed out. Prior quota-block status not retested with account.",
    "offer": "Home advertises $5 signup credit; exact signup timed out. Prior quota-block status not retested with account.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.272Z",
      "summary": "Home advertises $5 signup credit; exact signup timed out. Prior quota-block status not retested with account.",
      "sources": [
        "https://tokenlayer.net/",
        "https://tokenlayer.net/signup?ref=VMEETFKB",
        "https://tokenlayer.net/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "tokenreply",
    "name": "TokenReply",
    "url": "https://www.tokenreply.com/register?aff=3nnN",
    "logo": "assets/tokenreply-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-04",
    "rank": 1,
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Free-model subset; Plus $5/month. 174 catalog entries; paid and free groups differ; roleplay/SillyTavern/JanitorAI focus.",
    "offer": "Free-model subset; Plus $5/month. 174 catalog entries; paid and free groups differ; roleplay/SillyTavern/JanitorAI focus.",
    "guide": null,
    "featured": false,
    "directorySection": "Roleplay gateways",
    "badges": [],
    "serviceType": "Roleplay API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.363Z",
      "summary": "Free-model subset; Plus $5/month. 174 catalog entries; paid and free groups differ; roleplay/SillyTavern/JanitorAI focus.",
      "sources": [
        "https://www.tokenreply.com/",
        "https://www.tokenreply.com/register?aff=3nnN",
        "https://www.tokenreply.com/api/status",
        "https://www.tokenreply.com/api/pricing",
        "https://www.tokenreply.com/docs"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:58.363Z",
      "terms": "Free-model subset; Plus $5/month. 174 catalog entries; paid and free groups differ; roleplay/SillyTavern/JanitorAI focus.",
      "sources": [
        "https://www.tokenreply.com/",
        "https://www.tokenreply.com/register?aff=3nnN",
        "https://www.tokenreply.com/api/status",
        "https://www.tokenreply.com/api/pricing",
        "https://www.tokenreply.com/docs"
      ]
    }
  },
  {
    "id": "toptools",
    "name": "Top Tools AI",
    "url": "https://top-tools-ai.com/sign-up?ref=TOOL-FCBUPG8Q",
    "logo": "assets/toptools-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-04",
    "rank": 1,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "qwen3.8-max",
      "glm-5.3",
      "glm-5.3-flash",
      "glm-5.2",
      "deepseek-v4-pro",
      "deepseek-v4-flash",
      "mimo-v2.5-pro",
      "kimi-k2.7-code"
    ],
    "modelsNote": null,
    "blurb": "Basic $4.99 first month, then $9.99/month. Unlimited is a paid claim with concurrency/plan rules; a specific underlying model is not guaranteed.",
    "offer": "Basic $4.99 first month, then $9.99/month. Unlimited is a paid claim with concurrency/plan rules; a specific underlying model is not guaranteed.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid subscription bundles",
    "badges": [],
    "serviceType": "Subscription API bundle",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.613Z",
      "summary": "Basic $4.99 first month, then $9.99/month. Unlimited is a paid claim with concurrency/plan rules; a specific underlying model is not guaranteed.",
      "sources": [
        "https://top-tools-ai.com/",
        "https://top-tools-ai.com/sign-up?ref=TOOL-FCBUPG8Q",
        "https://top-tools-ai.com/api/status",
        "https://top-tools-ai.com/assets/index-B0QuYn4A.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:58.613Z",
      "terms": "Basic $4.99 first month, then $9.99/month. Unlimited is a paid claim with concurrency/plan rules; a specific underlying model is not guaranteed.",
      "sources": [
        "https://top-tools-ai.com/",
        "https://top-tools-ai.com/sign-up?ref=TOOL-FCBUPG8Q",
        "https://top-tools-ai.com/api/status",
        "https://top-tools-ai.com/assets/index-B0QuYn4A.js"
      ]
    }
  },
  {
    "id": "unorouter",
    "name": "UnoRouter",
    "url": "https://unorouter.com/register?aff=FG86",
    "logo": "assets/unorouter-logo.svg",
    "status": "auth",
    "flags": [],
    "addedAt": "2026-10-11",
    "rank": 2,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Free model subset advertised, 165 free of 298 listed on page; exact signup HTTP 403.",
    "offer": "Free model subset advertised, 165 free of 298 listed on page; exact signup HTTP 403.",
    "guide": null,
    "featured": false,
    "directorySection": "Roleplay gateways",
    "badges": [],
    "serviceType": "Roleplay + general API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.648Z",
      "summary": "Free model subset advertised, 165 free of 298 listed on page; exact signup HTTP 403.",
      "sources": [
        "https://unorouter.com/",
        "https://unorouter.com/register?aff=FG86",
        "https://unorouter.com/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Exact signup returned HTTP 403 on November 16, 2026; access needs review."
  },
  {
    "id": "utim",
    "name": "Utim",
    "url": "https://utim.dev/auth?mode=signup&ref=278c8461",
    "officialUrl": "https://utim.dev/",
    "logo": "assets/utim-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-12",
    "rank": 1,
    "kind": "terminal-agent",
    "protocol": [
      "openai"
    ],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "66+ models",
    "blurb": "Public plans: 15,000 credits/month and $5 usage allowance; free personal/open-source/noncommercial terms in bundle. npm exists; PyPI utim is 404.",
    "offer": "Public plans: 15,000 credits/month and $5 usage allowance; free personal/open-source/noncommercial terms in bundle. npm exists; PyPI utim is 404.",
    "gatewayFeatures": [
      "MCP tool support",
      "Project planning",
      "Code editing",
      "Test execution",
      "Instant /undo"
    ],
    "guide": null,
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "actionLabel": "Install",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.708Z",
      "summary": "Public plans: 15,000 credits/month and $5 usage allowance; free personal/open-source/noncommercial terms in bundle. npm exists; PyPI utim is 404.",
      "sources": [
        "https://utim.dev/",
        "https://utim.dev/auth?mode=signup&ref=278c8461",
        "https://utim.dev/api/status",
        "https://utim.dev/api/plans",
        "https://registry.npmjs.org/@emend-ai%2Futim/latest",
        "https://pypi.org/pypi/utim/json",
        "https://utim.dev/assets/index-BirjP92e.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:58.708Z",
      "terms": "Public plans: 15,000 credits/month and $5 usage allowance; free personal/open-source/noncommercial terms in bundle. npm exists; PyPI utim is 404.",
      "sources": [
        "https://utim.dev/",
        "https://utim.dev/auth?mode=signup&ref=278c8461",
        "https://utim.dev/api/status",
        "https://utim.dev/api/plans",
        "https://registry.npmjs.org/@emend-ai%2Futim/latest",
        "https://pypi.org/pypi/utim/json",
        "https://utim.dev/assets/index-BirjP92e.js"
      ]
    },
    "installCommand": "npm install -g @emend-ai/utim",
    "docsUrl": "https://utim.dev/"
  },
  {
    "id": "tokeness",
    "name": "Tokeness",
    "url": "https://tokeness.ai/sign-up?aff=ArdD",
    "logo": "assets/tokeness-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-14",
    "rank": 6,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "82 public catalog entries, check-in enabled; current quantified free inference not established. Latest notices describe pay-as-you-go groups.",
    "offer": "82 public catalog entries, check-in enabled; current quantified free inference not established. Latest notices describe pay-as-you-go groups.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.745Z",
      "summary": "82 public catalog entries, check-in enabled; current quantified free inference not established. Latest notices describe pay-as-you-go groups.",
      "sources": [
        "https://tokeness.ai/",
        "https://tokeness.ai/sign-up?aff=ArdD",
        "https://tokeness.ai/api/status",
        "https://tokeness.ai/api/pricing",
        "https://tokeness.ai/static/js/vendor-ui-primitives.9c82a068e9.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:58.745Z",
      "terms": "82 public catalog entries, check-in enabled; current quantified free inference not established. Latest notices describe pay-as-you-go groups.",
      "sources": [
        "https://tokeness.ai/",
        "https://tokeness.ai/sign-up?aff=ArdD",
        "https://tokeness.ai/api/status",
        "https://tokeness.ai/api/pricing",
        "https://tokeness.ai/static/js/vendor-ui-primitives.9c82a068e9.js"
      ]
    },
    "docsUrl": "setup.html"
  },
  {
    "id": "truesota",
    "name": "TrueSOTA",
    "url": "https://true-sota.com/register?aff=LNUW6HKJSM8W",
    "logo": "assets/truesota-wordmark.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-14",
    "rank": 8,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Sub2API frontend; advertises subscription-to-API conversion; client installation guides do not mean provider installation required.",
    "offer": "Sub2API frontend; advertises subscription-to-API conversion; client installation guides do not mean provider installation required.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:58.895Z",
      "summary": "Sub2API frontend; advertises subscription-to-API conversion; client installation guides do not mean provider installation required.",
      "sources": [
        "https://true-sota.com/",
        "https://true-sota.com/register?aff=LNUW6HKJSM8W",
        "https://true-sota.com/api/status",
        "https://true-sota.com/assets/index-Dh7xVEiM.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: Sub2API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:58.895Z",
      "terms": "Sub2API frontend; advertises subscription-to-API conversion; client installation guides do not mean provider installation required.",
      "sources": [
        "https://true-sota.com/",
        "https://true-sota.com/register?aff=LNUW6HKJSM8W",
        "https://true-sota.com/api/status",
        "https://true-sota.com/assets/index-Dh7xVEiM.js"
      ]
    }
  },
  {
    "id": "vyceai",
    "name": "Vyce AI",
    "url": "https://vyceai.com/signup?ref=VYCE_8RRA6P",
    "logo": "assets/vyceai-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 7,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Public frontend advertises $50 signup credit and 10M tokens/day promotional pool for GLM 5.3 Flash/Nemotron; possible account review and verification.",
    "offer": "Public frontend advertises $50 signup credit and 10M tokens/day promotional pool for GLM 5.3 Flash/Nemotron; possible account review and verification.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:59.542Z",
      "summary": "Public frontend advertises $50 signup credit and 10M tokens/day promotional pool for GLM 5.3 Flash/Nemotron; possible account review and verification.",
      "sources": [
        "https://vyceai.com/",
        "https://vyceai.com/signup?ref=VYCE_8RRA6P",
        "https://vyceai.com/api/status",
        "https://vyceai.com/assets/index-DDedJFMw.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:59.542Z",
      "terms": "Public frontend advertises $50 signup credit and 10M tokens/day promotional pool for GLM 5.3 Flash/Nemotron; possible account review and verification.",
      "sources": [
        "https://vyceai.com/",
        "https://vyceai.com/signup?ref=VYCE_8RRA6P",
        "https://vyceai.com/api/status",
        "https://vyceai.com/assets/index-DDedJFMw.js"
      ]
    }
  },
  {
    "id": "vsllm",
    "name": "VSLLM",
    "url": "https://vsllm.cc/register?aff=n46K",
    "logo": "assets/vsllm-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-02",
    "rank": 10,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Check-in grants a plan; 77 public catalog entries, exact free quota unconfirmed. Nov 9 notice restores vsllm.cc after recent domain/SSL issues.",
    "offer": "Check-in grants a plan; 77 public catalog entries, exact free quota unconfirmed. Nov 9 notice restores vsllm.cc after recent domain/SSL issues.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:59.676Z",
      "summary": "Check-in grants a plan; 77 public catalog entries, exact free quota unconfirmed. Nov 9 notice restores vsllm.cc after recent domain/SSL issues.",
      "sources": [
        "https://vsllm.cc/",
        "https://vsllm.cc/register?aff=n46K",
        "https://vsllm.cc/api/status",
        "https://vsllm.cc/api/pricing",
        "https://vsllm.cc/assets/index-OJQsOysn.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:59.676Z",
      "terms": "Check-in grants a plan; 77 public catalog entries, exact free quota unconfirmed. Nov 9 notice restores vsllm.cc after recent domain/SSL issues.",
      "sources": [
        "https://vsllm.cc/",
        "https://vsllm.cc/register?aff=n46K",
        "https://vsllm.cc/api/status",
        "https://vsllm.cc/api/pricing",
        "https://vsllm.cc/assets/index-OJQsOysn.js"
      ]
    }
  },
  {
    "id": "zerocat",
    "name": "ZeroCat",
    "url": "https://zero.cat/sign-up?aff=kpoU",
    "logo": "assets/zerocat-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-01",
    "rank": 18,
    "statusNote": "61 public catalog entries; Nov 11 free GPT test campaign ended Nov 12; Nov 12 notice reports several upstream groups failing.",
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "61 public catalog entries; Nov 11 free GPT test campaign ended Nov 12; Nov 12 notice reports several upstream groups failing.",
    "offer": "61 public catalog entries; Nov 11 free GPT test campaign ended Nov 12; Nov 12 notice reports several upstream groups failing.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:21:59.888Z",
      "summary": "61 public catalog entries; Nov 11 free GPT test campaign ended Nov 12; Nov 12 notice reports several upstream groups failing.",
      "sources": [
        "https://zero.cat/",
        "https://zero.cat/sign-up?aff=kpoU",
        "https://zero.cat/api/status",
        "https://zero.cat/api/pricing",
        "https://zero.cat/static/js/vendor-ui-primitives.4f950d0064.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API"
  },
  {
    "id": "qronos",
    "name": "Qronos",
    "url": "https://qronos.me/sign-up?aff=56dx",
    "logo": "assets/qronos-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-15",
    "rank": 7,
    "kind": "terminal-agent",
    "protocol": [],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "docsUrl": "https://qronos.me/docs",
    "gatewayFeatures": [
      "Real-time protocol normalization",
      "API key pooling",
      "Sub-millisecond failover"
    ],
    "blurb": "Qronos CLI lets you work on code in your terminal. Sign in to Qronos or use your own compatible API key.",
    "offer": "Pricing frontend says 10M starter tokens and daily check-ins; OpenAI/Anthropic route docs; account grant not tested.",
    "event": {
      "label": "72-HOUR FLASH RUSH",
      "duration": "72-hour event",
      "rewards": [
        "+1M tokens per verified developer invitation",
        "100M tokens each for the top 3 leaderboard members",
        "5 Invites = 10M Tokens"
      ]
    },
    "guide": null,
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-14T10:07:00Z",
      "summary": "Qronos CLI lets you work on code in your terminal. Sign in to Qronos or use your own compatible API key. Signup terms were last reviewed on November 16, 2026.",
      "sources": [
        "https://github.com/kumaryush18-cyber/qronos-cli",
        "https://qronos.me/",
        "https://qronos.me/sign-up?aff=56dx",
        "https://qronos.me/api/status",
        "https://qronos.me/assets/index-CHDaM-ge.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:21:59.948Z",
      "terms": "Pricing frontend says 10M starter tokens and daily check-ins; OpenAI/Anthropic route docs; account grant not tested.",
      "sources": [
        "https://qronos.me/",
        "https://qronos.me/sign-up?aff=56dx",
        "https://qronos.me/api/status",
        "https://qronos.me/assets/index-CHDaM-ge.js"
      ]
    },
    "updatedAt": "2026-12-14"
  },
  {
    "id": "aetherai",
    "name": "AetherAI",
    "url": "https://aether.cesiummc.space/sign-up?aff=XfVv",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-16",
    "rank": 6,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-5.5",
      "gpt-6.1-sol",
      "gpt-6-astra",
      "mai-image-2.6",
      "mai-image-2.6-flash",
      "qwen3.8-max",
      "deepseek-v4.1-flash",
      "gpt-6-luna"
    ],
    "modelsNote": "Provider-listed catalog IDs; model identity and inference have not been verified.",
    "blurb": "Eight public catalog entries. GitHub/Discord signup and daily check-in configured; allowance unconfirmed.",
    "offer": "Daily check-in enabled, amount unconfirmed. Public notice advertises referral credits and paid top-ups without quantifying credits. Password signup disabled.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-17T12:31:53.454Z",
      "summary": "Eight priced public catalog IDs; registration, GitHub and Discord OAuth enabled, password registration disabled. Check-in enabled; notice documents referral credits and paid top-ups without amounts.",
      "sources": [
        "https://aether.cesiummc.space/",
        "https://aether.cesiummc.space/sign-up?aff=XfVv",
        "https://aether.cesiummc.space/api/status",
        "https://aether.cesiummc.space/api/pricing",
        "https://aether.cesiummc.space/api/notice"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-17T12:31:53.454Z",
      "terms": "Eight priced public catalog IDs; registration, GitHub and Discord OAuth enabled, password registration disabled. Check-in enabled; notice documents referral credits and paid top-ups without amounts.",
      "sources": [
        "https://aether.cesiummc.space/",
        "https://aether.cesiummc.space/sign-up?aff=XfVv",
        "https://aether.cesiummc.space/api/status",
        "https://aether.cesiummc.space/api/pricing",
        "https://aether.cesiummc.space/api/notice"
      ]
    },
    "docsUrl": "https://docs.aether.cesiummc.space",
    "statusNote": "Use the configured GitHub or Discord access path; account creation and inference not tested.",
    "updatedAt": "2026-11-17"
  },
  {
    "id": "byesu",
    "name": "Byesu API",
    "url": "https://byesu.com/sign-up?aff=CCci",
    "logo": "assets/byesu-logo.jpg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-16",
    "rank": 4,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "67 public catalog entries; pay-as-you-go/no subscription messaging. Signup enabled, no established free allowance.",
    "offer": "67 public catalog entries; pay-as-you-go/no subscription messaging. Signup enabled, no established free allowance.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:00.332Z",
      "summary": "67 public catalog entries; pay-as-you-go/no subscription messaging. Signup enabled, no established free allowance.",
      "sources": [
        "https://byesu.com/",
        "https://byesu.com/sign-up?aff=CCci",
        "https://byesu.com/api/status",
        "https://byesu.com/api/pricing",
        "https://byesu.com/static/js/vendor-ui-primitives.cddc2a93e8.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:00.332Z",
      "terms": "67 public catalog entries; pay-as-you-go/no subscription messaging. Signup enabled, no established free allowance.",
      "sources": [
        "https://byesu.com/",
        "https://byesu.com/sign-up?aff=CCci",
        "https://byesu.com/api/status",
        "https://byesu.com/api/pricing",
        "https://byesu.com/static/js/vendor-ui-primitives.cddc2a93e8.js"
      ]
    },
    "docsUrl": "https://docs.byesu.com"
  },
  {
    "id": "freegg",
    "name": "FreeGG",
    "url": "https://freegg.app/sign-up?aff=JkOS",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-11-14",
    "rank": null,
    "kind": "newapi-gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gpt-6.1-sol"
    ],
    "modelsNote": "gpt-6.1-sol availability supplied by the directory owner. The public catalog requires login; inference has not been tested.",
    "blurb": "A unified AI API gateway and admin dashboard with gpt-6.1-sol. Sign in with email or username and password, or use GitHub.",
    "offer": "GitHub registration is enabled for accounts at least 30 days old. A free allowance is not publicly confirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [
      "Referral",
      "gpt-6.1-sol",
      "Free allowance unconfirmed"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-16T08:00:00Z",
      "summary": "Public status settings enable password login, GitHub OAuth and registration; password registration and daily check-in are disabled. The public announcement requires a GitHub account at least 30 days old. gpt-6.1-sol availability was supplied by the directory owner; the pricing catalog requires authentication.",
      "sources": [
        "https://freegg.app/",
        "https://freegg.app/sign-up?aff=JkOS",
        "https://freegg.app/api/status",
        "https://freegg.app/api/pricing",
        "https://freegg.app/api/notice"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Password login is enabled; password registration and daily check-in are disabled. Account creation and inference have not been tested.",
    "softwareNote": "Same software: New API / One API",
    "updatedAt": "2026-12-16",
    "newListing": {
      "siteLive": true,
      "accountPath": "GitHub OAuth configured on public signup",
      "checkedAt": "2026-11-17T12:31:53.458Z",
      "sources": [
        "https://freegg.app/",
        "https://freegg.app/sign-up?aff=JkOS",
        "https://freegg.app/api/status",
        "https://freegg.app/api/pricing",
        "https://freegg.app/api/notice"
      ]
    },
    "check": {
      "level": "research",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": false,
      "checkedAt": "2026-12-16T08:00:00Z",
      "sources": [
        "https://freegg.app/",
        "https://freegg.app/sign-up?aff=JkOS",
        "https://freegg.app/api/status",
        "https://freegg.app/api/pricing",
        "https://freegg.app/api/notice"
      ]
    },
    "recentListing": true,
    "officialUrl": "https://freegg.app/",
    "gatewayFeatures": [
      "Unified AI API gateway and admin dashboard.",
      "Email/username and password login, plus GitHub sign-in."
    ]
  },
  {
    "id": "xingchiapi",
    "name": "XingChiAPI",
    "url": "https://xingchiapi.com/register?aff=UYPXP6PBYD4X",
    "logo": "assets/xingchiapi-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-14",
    "rank": 10,
    "kind": "gateway",
    "protocol": [
      "anthropic"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "Claude",
      "GPT",
      "Gemini",
      "Antigravity"
    ],
    "modelsNote": "XingChiAPI lists these model families without individual model IDs.",
    "blurb": "This community gateway routes requests to Claude, GPT, Gemini and Antigravity through one API key with session persistence.",
    "offer": "Get 300 daily bonus API credits. Subscribe to XingChiAPI and get $1,000 in bonus API credits.",
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-15T05:41:00Z",
      "summary": "The homepage lists four model families, session persistence and usage-based billing. The directory maintainer confirmed the $1,000 subscriber bonus. The directory owner supplied the 300 daily bonus API-credit offer on December 16.",
      "sources": [
        "https://xingchiapi.com/home",
        "https://xingchiapi.com/register?aff=UYPXP6PBYD4X"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: Sub2API",
    "check": {
      "level": "research",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": false,
      "checkedAt": "2026-12-15T05:41:00Z",
      "sources": [
        "https://xingchiapi.com/home",
        "https://xingchiapi.com/register?aff=UYPXP6PBYD4X"
      ]
    },
    "updatedAt": "2026-12-16",
    "authType": "api-key",
    "subscriberBonus": {
      "amount": "$1,000",
      "note": "Get your bonus when you subscribe."
    },
    "gatewayFeatures": [
      "星驰API公益站 is a community gateway with session persistence and automatic failover.",
      "The homepage shows a POST request to /v1/messages."
    ],
    "dailyBonus": {
      "amount": "300",
      "label": "daily bonus API credits"
    }
  },
  {
    "id": "patchbay",
    "name": "Patchbay",
    "url": "https://patchbay.cv/signup?ref=EL4B7phWlE",
    "logo": "assets/patchbay-logo.svg",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-12-15",
    "rank": 15,
    "kind": "newapi-gateway",
    "protocol": [
      "openai"
    ],
    "authType": "api-key",
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "GPT Sol",
      "GPT Astra"
    ],
    "modelsNote": "The provider lists model families without exact model IDs.",
    "blurb": "Route requests across model families through one OpenAI-compatible endpoint with automatic failover and hard spending limits.",
    "offer": "Patchbay advertises a free tier. Its $500 credit with no expiration applied only to accounts created before the migration notice.",
    "statusNote": "Patchbay warned that some requests could fail in bursts during its capacity upgrade.",
    "gatewayFeatures": [
      "Send chat requests to https://patchbay.cv/v1/chat/completions."
    ],
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral",
      "Free tier"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-15T05:25:00Z",
      "summary": "Patchbay describes an OpenAI-compatible gateway and a free tier. The referral page opens account creation.",
      "sources": [
        "https://patchbay.cv/signup?ref=EL4B7phWlE"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "Public registration page available via referral link.",
      "checkedAt": "2026-12-15T05:25:00Z",
      "sources": [
        "https://patchbay.cv/signup?ref=EL4B7phWlE"
      ]
    }
  },
  {
    "id": "openminds",
    "name": "OpenMinds 公益站",
    "url": "https://openminds.one/register?aff=2K3BHFSZB5H3",
    "logo": "assets/openminds-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-15",
    "rank": 6,
    "kind": "gateway",
    "protocol": [
      "anthropic"
    ],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "Claude",
      "GPT",
      "Gemini",
      "Antigravity"
    ],
    "modelsNote": "The provider lists model families without exact model IDs.",
    "blurb": "This community gateway offers a daily free Codex (GPT) quota and supports Claude, Gemini and Antigravity through the same API.",
    "offer": "The homepage does not specify the size of the daily quota or the request rate limits.",
    "gatewayFeatures": [
      "The gateway supports session persistence across requests.",
      "The homepage shows a POST request to /v1/messages and links to the dashboard."
    ],
    "guide": null,
    "featured": false,
    "directorySection": "Recurring free offers",
    "badges": [
      "Referral",
      "Daily Codex quota"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-15T05:25:00Z",
      "summary": "OpenMinds advertises a daily Codex quota, session persistence and four model families. The registration page is reachable.",
      "sources": [
        "https://openminds.one/register?aff=2K3BHFSZB5H3"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "Public registration page available via referral link.",
      "checkedAt": "2026-12-15T05:25:00Z",
      "sources": [
        "https://openminds.one/register?aff=2K3BHFSZB5H3"
      ]
    }
  },
  {
    "id": "windflow",
    "name": "WindFlow API",
    "url": "https://boongle-ai.bond/register?aff=ACY4WC67QHL2",
    "logo": "assets/windflow-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-15",
    "rank": 16,
    "kind": "gateway",
    "protocol": [
      "anthropic"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "Claude",
      "GPT",
      "Gemini",
      "Antigravity"
    ],
    "modelsNote": "The provider lists model families without exact model IDs.",
    "blurb": "Use one endpoint for Claude, GPT, Gemini and Antigravity. WindFlow routes each request to the upstream provider and supports session persistence.",
    "offer": "WindFlow links to a usage dashboard. Its homepage gives no pricing, free allowance or rate limits.",
    "gatewayFeatures": [
      "Send a POST request to /v1/messages to use the gateway."
    ],
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral",
      "Free allowance unconfirmed"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-15T05:25:00Z",
      "summary": "WindFlow shows multi-model routing, session persistence and dashboard access. The registration page is reachable.",
      "sources": [
        "https://boongle-ai.bond/register?aff=ACY4WC67QHL2"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "Public registration page available via referral link.",
      "checkedAt": "2026-12-15T05:25:00Z",
      "sources": [
        "https://boongle-ai.bond/register?aff=ACY4WC67QHL2"
      ]
    }
  },
  {
    "id": "nous",
    "name": "Nous",
    "url": "https://nousai.site/r/zx3gjuer",
    "logo": "assets/nousai.ico",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-14",
    "rank": 5,
    "kind": "gateway",
    "protocol": [
      "openai",
      "anthropic"
    ],
    "authType": "api-key",
    "freeShape": "free-tier",
    "noCard": true,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [
      "moonshotai/kimi-k3.1-pro",
      "openai/gpt-6.2-astra",
      "deepseek-ai/deepseek-v4.1-flash",
      "openai/gpt-6.2-sol",
      "nous/glm-5.3-ultrafast",
      "qwen/qwen-3.5-397b-a17b",
      "Mistral Large 4",
      "MiniMax M3.1 Flash",
      "Grok"
    ],
    "modelsNote": "Selected model IDs and families. Availability depends on the plan and current capacity.",
    "blurb": "Use one API key for 28 models, including Kimi, GPT, Grok, DeepSeek, GLM and Qwen.",
    "offer": "The referral offer includes $5 when you join, $2 in free usage each week and $5 more on your first purchase. No card required.",
    "statusNote": "GPT models can slow down or become temporarily unavailable at peak times.",
    "guide": null,
    "featured": false,
    "directorySection": "Recurring free offers",
    "badges": [
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-14T09:53:00Z",
      "summary": "The invitation page lists 28 models, OpenAI and Anthropic compatibility, Google and GitHub signup and the referral credits.",
      "sources": [
        "https://nousai.site/r/zx3gjuer"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-12-14T09:53:00Z",
      "terms": "$5 on signup, $2 in weekly usage and $5 on the first purchase. No card needed.",
      "sources": [
        "https://nousai.site/r/zx3gjuer"
      ]
    }
  },
  {
    "id": "fujcloud",
    "name": "AI System FujCloud",
    "url": "https://ai.fujcloud.com/sign-up?aff=1WEy",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-12-10",
    "rank": 11,
    "kind": "newapi-gateway",
    "protocol": [
      "openai"
    ],
    "authType": "api-key",
    "freeShape": "unknown",
    "noCard": true,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "deepseek-v4-flash",
      "deepseek-v4-pro",
      "deepseek-v4.1-flash",
      "gpt-5.6-luna",
      "gpt-image-2",
      "glm-5.3-flash",
      "command-a-plus-05-2026",
      "qwen3.8-flash"
    ],
    "modelsNote": "Selected model IDs from the public catalog. Check the available groups for current rates.",
    "blurb": "One OpenAI-compatible API for 15+ models, with automatic failover, scoped keys, and a usage dashboard.",
    "offer": "FujCloud offers pay-as-you-go access and monthly plans. It advertises daily promo codes through Telegram.",
    "officialUrl": "https://ai.fujcloud.com/",
    "docsUrl": "https://ai.fujcloud.com/docs",
    "gatewayFeatures": [
      "OpenAI-compatible API base URL: https://ai.fujcloud.com/v1"
    ],
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-10T09:19:16.397Z",
      "summary": "The homepage and referral signup are reachable, public settings enable password registration, and the pricing catalog lists the featured model IDs.",
      "sources": [
        "https://ai.fujcloud.com/",
        "https://ai.fujcloud.com/sign-up?aff=1WEy",
        "https://ai.fujcloud.com/api/status",
        "https://ai.fujcloud.com/api/pricing"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-12-10T09:19:16.397Z",
      "terms": "The public pricing catalog lists model rates and eligible groups. FujCloud advertises pay-as-you-go access and monthly plans.",
      "sources": [
        "https://ai.fujcloud.com/sign-up?aff=1WEy",
        "https://ai.fujcloud.com/api/status",
        "https://ai.fujcloud.com/api/pricing"
      ]
    }
  },
  {
    "id": "turborouter",
    "name": "TurboRouter",
    "url": "https://turborouter.us.ci/sign-up?aff=WI6wEUldnOO3BwgkNO5akY4l",
    "logo": "assets/turborouter-logo.svg",
    "status": "live",
    "flags": [
      "newapi"
    ],
    "addedAt": "2026-12-09",
    "rank": 12,
    "kind": "newapi-gateway",
    "protocol": [
      "openai"
    ],
    "authType": "api-key",
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "gpt-4o",
      "minimax-m2.5",
      "nano-banana-pro",
      "qwen3.8-max-0902",
      "glm-4.7",
      "claude-sonnet-4.6"
    ],
    "modelsNote": "Featured model IDs in the provider overview. Check Model Plaza for enabled models and current rates.",
    "blurb": "One OpenAI-compatible API for multiple models, with a shared dashboard and advertised community free quota.",
    "offer": "The dashboard manages API keys, usage, and free and paid quotas. Sign in to Model Plaza to check model availability and rates before sending requests.",
    "officialUrl": "https://turborouter.us.ci/",
    "gatewayFeatures": [
      "OpenAI-compatible API base URL: https://turborouter.us.ci/v1",
      "Chat completions: POST /v1/chat/completions"
    ],
    "guide": null,
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-09T07:03:27.857Z",
      "summary": "The public signup page is reachable. Public settings enable password registration, GitHub sign-in, and daily check-in. The pricing endpoint requires sign-in.",
      "sources": [
        "https://turborouter.us.ci/",
        "https://turborouter.us.ci/sign-up?aff=WI6wEUldnOO3BwgkNO5akY4l",
        "https://turborouter.us.ci/api/status",
        "https://turborouter.us.ci/api/pricing"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "Public signup with password registration and GitHub sign-in configured.",
      "checkedAt": "2026-12-09T07:03:27.857Z",
      "sources": [
        "https://turborouter.us.ci/sign-up?aff=WI6wEUldnOO3BwgkNO5akY4l",
        "https://turborouter.us.ci/api/status"
      ]
    }
  },
  {
    "id": "omniai",
    "name": "OmniAI",
    "url": "https://sub.omniai.cc/register?aff=cf09c5d384f2",
    "logo": "assets/omniai-logo-160.webp",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-09",
    "rank": null,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [
      "anthropic"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "models": [],
    "modelsNote": "Exact model IDs are undocumented.",
    "blurb": "One AI gateway for Claude, GPT, Gemini, and Antigravity with session persistence.",
    "offer": "Get $1,000 in Astra & Sol credits, plus $288 in daily rewards!",
    "officialUrl": "https://sub.omniai.cc/",
    "gatewayFeatures": [
      "The provider’s API example uses POST /v1/messages."
    ],
    "guide": null,
    "featured": false,
    "directorySection": "Pinned",
    "badges": [
      "Referral",
      "Astra & Sol credits",
      "Daily rewards"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-12-09T07:03:27.937Z",
      "summary": "The registration page is reachable. Public settings enable registration and invitation codes, and the dashboard route is available. The directory owner supplied the $1,000 Astra & Sol credit offer and $288 daily rewards on December 16; account access, reward redemption and inference have not been tested.",
      "sources": [
        "https://sub.omniai.cc/",
        "https://sub.omniai.cc/register?aff=cf09c5d384f2",
        "https://sub.omniai.cc/api/v1/settings/public",
        "https://sub.omniai.cc/dashboard"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "Public registration with invitation codes enabled.",
      "checkedAt": "2026-12-09T07:03:27.937Z",
      "sources": [
        "https://sub.omniai.cc/register?aff=cf09c5d384f2",
        "https://sub.omniai.cc/api/v1/settings/public"
      ]
    },
    "creditPromotion": {
      "credits": "$1,000",
      "creditLabel": "Astra & Sol credits",
      "daily": "$288",
      "dailyLabel": "Daily rewards"
    },
    "updatedAt": "2026-12-16"
  },
  {
    "id": "pixrouter",
    "name": "PixRouter",
    "url": "https://pixrouter.com/sign-up?aff=gzbr",
    "logo": "assets/pixrouter-logo-160.webp",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-25",
    "rank": null,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Image generation with GPT Image, DALL-E, Imagen, Flux, SDXL and Midjourney routes in the public catalog. Free allowance not confirmed.",
    "offer": "Image-generation routes listed. Free-credit allowance not confirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Pinned",
    "badges": [
      "Image Generation"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:00.906Z",
      "summary": "643 public pricing entries; explicit image-generation endpoint types with GPT Image, DALL-E, Imagen, Flux, SDXL and Midjourney variants. Free allowance unknown.",
      "sources": [
        "https://pixrouter.com/",
        "https://pixrouter.com/sign-up?aff=gzbr",
        "https://pixrouter.com/api/status",
        "https://pixrouter.com/api/pricing",
        "https://pixrouter.com/docs.html",
        "https://pixrouter.com/static/js/vendor-ui-primitives.d5a7f3402d.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:00.906Z",
      "terms": "643 public pricing entries; explicit image-generation endpoint types with GPT Image, DALL-E, Imagen, Flux, SDXL and Midjourney variants. Free allowance unknown.",
      "sources": [
        "https://pixrouter.com/",
        "https://pixrouter.com/sign-up?aff=gzbr",
        "https://pixrouter.com/api/status",
        "https://pixrouter.com/api/pricing",
        "https://pixrouter.com/docs.html",
        "https://pixrouter.com/static/js/vendor-ui-primitives.d5a7f3402d.js"
      ]
    }
  },
  {
    "id": "routixai",
    "name": "RoutixAI",
    "url": "https://routixai.online/login?ref=vlTlJevJHVqZWJZB",
    "officialUrl": "https://routixai.online",
    "docsUrl": "https://routixai.online/models",
    "logo": "assets/routixai-logo-small-160.webp",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-15",
    "rank": null,
    "kind": "gateway",
    "protocol": ["openai", "anthropic"],
    "authType": "api-key",
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "Provider-listed models span OpenAI, Anthropic, Google, DeepSeek and xAI. Model access and limits vary by plan; consult the current catalog. Supplied GPT 6.3 Astra and DeepSeek V4.1 Flash 1214 screenshots are model-result examples, not independent verification.",
    "blurb": "A pay-as-you-go AI API gateway with OpenAI and Anthropic compatibility, multiple providers, transparent pricing and flexible balance-based billing.",
    "offer": "Free tier with daily token allowances. Plans: Free, Go $4/month, Plus $10/month, Pro $20/month, Enterprise $50/month. You can also top up and pay per request. Model access and limits vary by plan.",
    "guide": null,
    "featured": false,
    "recentListing": true,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["AI API Gateway", "Free tier", "Pay per use", "Referral"],
    "serviceType": "AI API Gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "dataFormat": "OpenAI- and Anthropic-compatible APIs",
    "rateLimit": "Daily allowances and per-model limits vary by plan; check the catalog.",
    "gatewayFeatures": [
      "One integration for models from OpenAI, Anthropic, Google, DeepSeek and xAI.",
      "Per-1M token pricing, context windows and limits in the model catalog.",
      "Pay-per-use billing, balance top-ups and usage history.",
      "Compatible with Claude Code, Cursor, Cline, OpenCode and OpenAI SDK integrations.",
      "API Base URL: https://routixai.online/v1"
    ],
    "evidence": {
      "checkedAt": "2026-12-15T08:00:00Z",
      "summary": "Public homepage and catalog reachable. Provider description and plan amounts supplied by the directory owner; availability and plan eligibility should be checked in the current catalog. No account or inference test performed.",
      "sources": ["https://routixai.online", "https://routixai.online/models"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://routixai.online/login?ref=vlTlJevJHVqZWJZB",
      "checkedAt": "2026-12-15T08:00:00Z",
      "sources": ["https://routixai.online", "https://routixai.online/models"]
    }
  },
  {
    "id": "jarvisai",
    "name": "Jarvis AI",
    "url": "https://jarvisai.to/register?aff=NLL9L43WK4EY",
    "logo": "assets/jarvisai.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-20",
    "rank": null,
    "recentListing": true,
    "kind": "coding-service",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "Jarvis AI is currently in maintenance. The next model update is TBA for January 2027.",
    "modelStatus": "maintenance",
    "modelSpotlight": "Jan 2027 · TBA",
    "blurb": "Jarvis AI is currently in maintenance. Its next model update is TBA for January 2027. Stay tuned.",
    "offer": "The supplied promotion describes daily check-in credits with larger rewards for consecutive streaks, supply boxes worth up to $2,000 for heavy daily users, and $200 per invited friend. Terms and availability are not independently verified.",
    "featured": false,
    "directorySection": "Cloud AI apps / resources",
    "badges": [
      "Referral",
      "Daily rewards",
      "Codex integration"
    ],
    "serviceType": "Developer AI service",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-20T11:16:52Z",
      "summary": "The maintenance notice and January 2027 update timing were provided for this directory listing. Provider status is not independently verified.",
      "sources": [
        "https://jarvisai.to/register?aff=NLL9L43WK4EY"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://jarvisai.to/register?aff=NLL9L43WK4EY",
      "checkedAt": "2026-12-20T11:16:52Z",
      "sources": [
        "https://jarvisai.to/register?aff=NLL9L43WK4EY"
      ]
    }
  },
  {
    "id": "sub2api",
    "name": "Sub2API",
    "url": "https://api.ai868.top/register?aff=9VDLQD3GS7SA",
    "logo": "assets/xingchiapi-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-18",
    "rank": null,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": ["Claude", "GPT", "Gemini", "Antigravity"],
    "modelsNote": "The supplied overview lists these model families; exact model IDs and availability are not documented.",
    "blurb": "Sub2API presents subscription-based AI access through one API endpoint, routing requests to upstream providers. Its supplied overview highlights session persistence across requests.",
    "offer": "The supplied overview does not establish a free API allowance or pricing terms. Inference has not been tested.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["Referral"],
    "serviceType": "Subscription-to-API platform",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "softwareNote": "Same software: XingChiAPI",
    "gatewayFeatures": [
      "Converts subscription-based AI access to a unified API interface.",
      "The supplied example shows a request routed to an upstream provider and a successful 200 OK response.",
      "Session persistence is highlighted for conversations across requests."
    ],
    "evidence": {
      "checkedAt": "2026-12-18T13:33:42.407Z",
      "summary": "Listing details are based on the overview supplied by the directory owner. Account access, pricing, model availability and inference have not been independently verified.",
      "sources": ["https://api.ai868.top/register?aff=9VDLQD3GS7SA"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://api.ai868.top/register?aff=9VDLQD3GS7SA",
      "checkedAt": "2026-12-18T13:33:42.407Z",
      "sources": ["https://api.ai868.top/register?aff=9VDLQD3GS7SA"]
    }
  },
  {
    "id": "anytoken",
    "name": "Anytoken",
    "url": "https://anytoken.us.ci/sign-up?aff=TCe0",
    "officialUrl": "https://anytoken.us.ci/",
    "logo": "assets/gorouterlogo.png",
    "status": "review",
    "statusNote": "Listing details were supplied by the directory owner; website availability and inference have not been independently checked.",
    "flags": [],
    "addedAt": "2026-12-21",
    "rank": 1,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": ["OpenAI", "Claude", "Gemini", "DeepSeek", "Qwen", "Llama"],
    "modelsNote": "These model families were supplied for this listing; exact model IDs and availability are not documented.",
    "blurb": "Unified AI API gateway supporting OpenAI, Claude, Gemini, DeepSeek, Qwen, and Llama.",
    "offer": "Pay-as-you-go billing is listed as a feature. Pricing details, model counts, uptime, and inference have not been independently confirmed.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["Multi-protocol", "Pay-as-you-go"],
    "serviceType": "AI API Gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "gatewayFeatures": [
      "Multi-protocol compatibility.",
      "Load balancing.",
      "Usage monitoring.",
      "Pay-as-you-go billing.",
      "Team permissions.",
      "Open-source self-hosting."
    ],
    "evidence": {
      "summary": "Listing details were supplied by the directory owner; website reachability, feature availability, pricing, and inference have not been independently checked.",
      "sources": ["https://anytoken.us.ci/", "https://anytoken.us.ci/sign-up?aff=TCe0"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "ownerSubmitted": true,
      "submittedAt": "2026-12-21",
      "accountPath": "https://anytoken.us.ci/sign-up?aff=TCe0",
      "sources": ["https://anytoken.us.ci/", "https://anytoken.us.ci/sign-up?aff=TCe0"]
    }
  },
  {
    "id": "tokenfuture",
    "name": "TokenFuture.si",
    "url": "https://tokenfuture.si/register?aff=FP923D996NFS",
    "logo": "assets/xingchiapi-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-22",
    "rank": null,
    "recentListing": true,
    "kind": "gateway",
    "protocol": ["openai", "anthropic"],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": ["Claude", "Gemini", "Antigravity", "GPT 6.3 Astra", "GPT 6.2 Astra", "GPT 6.2 Sol"],
    "modelsNote": "Model names are platform-listed aliases supplied by the directory owner; availability and names may change.",
    "blurb": "TokenFuture.si is described as a unified AI API gateway for Claude, Gemini, Antigravity and GPT model aliases, with one API key, usage-based billing, and routing across upstream accounts.",
    "offer": "The supplied overview describes automatic failover, load balancing, quotas and usage analytics. Pricing, model availability and service behavior have not been independently verified.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["Referral", "OpenAI-compatible", "Anthropic-compatible"],
    "serviceType": "AI API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "summary": "Description and model aliases were supplied by the directory owner. Pricing, availability and inference have not been independently verified.",
      "sources": ["https://tokenfuture.si/register?aff=FP923D996NFS"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://tokenfuture.si/register?aff=FP923D996NFS",
      "checkedAt": "2026-12-22T00:00:00Z",
      "sources": ["https://tokenfuture.si/register?aff=FP923D996NFS"]
    }
  },
  {
    "id": "a6api",
    "name": "A6API",
    "url": "https://a6api.ai/?auth=register&aff=nF6E",
    "logo": "assets/a6api-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-22",
    "rank": null,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": ["GPT 6.3 Astra", "GPT 6.2 Sol", "GPT 6 Luna", "DeepSeek v4.1 Flash", "Claude", "Gemini"],
    "modelsNote": "Names and model aliases come from the supplied marketplace summary and are not independently verified.",
    "blurb": "A6API is described as a unified OpenAI-compatible AI gateway and token marketplace, with smart routing across model channels and support for chat, coding and multimodal workloads.",
    "offer": "The supplied marketing summary claims price and latency optimization, prompt caching and automatic failover. Listed prices, channel counts and performance figures are unverified.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["Referral", "OpenAI-compatible", "Marketplace"],
    "serviceType": "AI API marketplace and gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "summary": "The listing description, model aliases and marketing claims were supplied by the directory owner; pricing, performance, availability and inference have not been independently verified.",
      "sources": ["https://a6api.ai/?auth=register&aff=nF6E"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://a6api.ai/?auth=register&aff=nF6E",
      "checkedAt": "2026-12-22T00:00:00Z",
      "sources": ["https://a6api.ai/?auth=register&aff=nF6E"]
    }
  },
  {
    "id": "12zx",
    "name": "12ZX API公益站",
    "url": "https://api.12zx.net/register?ref=X8PXM4N7",
    "logo": "assets/12zx-logo.jpg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-17",
    "rank": null,
    "recentListing": true,
    "kind": "gateway",
    "protocol": ["openai"],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": ["GPT", "Claude", "Gemini", "Llama", "Moonshot", "Zhipu"],
    "modelsNote": "Model families described in the supplied overview; exact models and availability may vary.",
    "blurb": "12ZX describes a single OpenAI-compatible API for GPT, Claude, Gemini, Llama, Moonshot and Zhipu models. Its overview highlights smart scheduling with backup-channel fallback, risk controls, and quota and usage reporting.",
    "offer": "The supplied overview does not establish a free API allowance or pricing terms. Inference has not been tested.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["Referral", "OpenAI-compatible"],
    "serviceType": "Hosted AI API gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-17T05:24:45Z",
      "summary": "Referral page reached on December 17, 2026. Listing details are based on the overview supplied by the directory owner; account access and inference have not been tested.",
      "sources": ["https://api.12zx.net/register?ref=X8PXM4N7"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://api.12zx.net/register?ref=X8PXM4N7",
      "checkedAt": "2026-12-17T05:24:45Z",
      "sources": ["https://api.12zx.net/register?ref=X8PXM4N7"]
    }
  },
  {
    "id": "adaptionlabs",
    "name": "Adaption",
    "url": "https://adaptionlabs.ai/app/auth/referral?ref=21df501add23a05a1fa2ba48",
    "logo": "assets/adaptionlabs.ico",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-17",
    "rank": null,
    "recentListing": true,
    "kind": "platform",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "The supplied overview does not establish model IDs, inference API access or availability.",
    "blurb": "Adaption presents a custom AI training platform built around adaptive data, continuously improving models and human-facing interfaces. Its AutoScientist workflow is described as automating experiments and training recipes, while its data tools improve, generate and connect datasets.",
    "offer": "The supplied overview contains unfinished 0% performance placeholders, so model-performance claims are unverified. Free access, pricing and inference API availability are not established.",
    "featured": false,
    "directorySection": "Cloud AI apps / resources",
    "badges": ["Referral", "Custom AI training"],
    "serviceType": "Custom AI training platform",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-17T05:24:45Z",
      "summary": "Referral page reached on December 17, 2026. Listing details are based on the overview supplied by the directory owner; account access, model performance and inference have not been tested.",
      "sources": ["https://adaptionlabs.ai/app/auth/referral?ref=21df501add23a05a1fa2ba48"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://adaptionlabs.ai/app/auth/referral?ref=21df501add23a05a1fa2ba48",
      "checkedAt": "2026-12-17T05:24:45Z",
      "sources": ["https://adaptionlabs.ai/app/auth/referral?ref=21df501add23a05a1fa2ba48"]
    }
  },
  {
    "id": "zurelay",
    "name": "Zurelay",
    "url": "https://zurelay.com/signup?ref=HABI6Z6Z",
    "logo": "assets/zurelay-logo.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-11",
    "rank": 3,
    "kind": "gateway",
    "protocol": [
      "anthropic",
      "openai"
    ],
    "authType": [
      "api-key"
    ],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "claude-opus-5-5",
      "gpt-6-astra",
      "deepseek-v4-flash",
      "zurelay-auto"
    ],
    "modelsNote": "90 models advertised",
    "blurb": "Published pay-as-you-go text/image prices; current free grant unconfirmed. Sample dashboard savings and latency are not audit measurements.",
    "offer": "Published pay-as-you-go text/image prices; current free grant unconfirmed. Sample dashboard savings and latency are not audit measurements.",
    "gatewayFeatures": [
      "Automatic failover",
      "Spend caps per API key",
      "Text, image and video endpoints"
    ],
    "docsUrl": "https://zurelay.com/docs",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:00.956Z",
      "summary": "Published pay-as-you-go text/image prices; current free grant unconfirmed. Sample dashboard savings and latency are not audit measurements.",
      "sources": [
        "https://zurelay.com/",
        "https://zurelay.com/signup?ref=HABI6Z6Z",
        "https://zurelay.com/api/status",
        "https://zurelay.com/assets/index-D1VL1d3S.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:00.956Z",
      "terms": "Published pay-as-you-go text/image prices; current free grant unconfirmed. Sample dashboard savings and latency are not audit measurements.",
      "sources": [
        "https://zurelay.com/",
        "https://zurelay.com/signup?ref=HABI6Z6Z",
        "https://zurelay.com/api/status",
        "https://zurelay.com/assets/index-D1VL1d3S.js"
      ]
    }
  },
  {
    "id": "qoder",
    "name": "Qoder",
    "url": "https://qoder.com/activities?referral_code=J7alB0RB6kGqmZGIqbVuC0VWwVNVEpXy",
    "logo": "assets/qoder-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-11-11",
    "rank": 2,
    "kind": "coding-ide",
    "protocol": [],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "300 credits and 14-day Pro trial on first sign-in to latest client; no VMs. Free basic models continue with limits. Invitee 500 referral credits require first paid subscription.",
    "offer": "300 credits and 14-day Pro trial on first sign-in to latest client; no VMs. Free basic models continue with limits. Invitee 500 referral credits require first paid subscription.",
    "actionLabel": "Install",
    "docsUrl": "https://docs.qoder.com/",
    "guide": null,
    "productFeatures": [
      [
        "Tools",
        "IDE, CLI + JetBrains plugin"
      ],
      [
        "Workflow",
        "Agentic coding"
      ],
      [
        "Project context",
        "Codebase awareness"
      ],
      [
        "Offers",
        "See referral activities"
      ]
    ],
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "evidence": {
      "checkedAt": "2026-11-16T07:22:01.005Z",
      "summary": "300 credits and 14-day Pro trial on first sign-in to latest client; no VMs. Free basic models continue with limits. Invitee 500 referral credits require first paid subscription.",
      "sources": [
        "https://qoder.com/",
        "https://qoder.com/activities?referral_code=J7alB0RB6kGqmZGIqbVuC0VWwVNVEpXy",
        "https://qoder.com/api/status",
        "https://docs.qoder.com/account/pricing.md",
        "https://docs.qoder.com/events/invite-friends.md"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:01.005Z",
      "terms": "300 credits and 14-day Pro trial on first sign-in to latest client; no VMs. Free basic models continue with limits. Invitee 500 referral credits require first paid subscription.",
      "sources": [
        "https://qoder.com/",
        "https://qoder.com/activities?referral_code=J7alB0RB6kGqmZGIqbVuC0VWwVNVEpXy",
        "https://qoder.com/api/status",
        "https://docs.qoder.com/account/pricing.md",
        "https://docs.qoder.com/events/invite-friends.md"
      ]
    }
  },
  {
    "id": "kvotum",
    "name": "KVOTUM",
    "url": "https://myapi.buzz/?ref=41a98df6",
    "logo": "assets/kvotum-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-31",
    "rank": 6,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Ruble pay-as-you-go gateway, no subscription; catalog lists free/MiniMax-M3.1-Flash with no charge shown; free quota unconfirmed.",
    "offer": "Ruble pay-as-you-go gateway, no subscription; catalog lists free/MiniMax-M3.1-Flash with no charge shown; free quota unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:01.152Z",
      "summary": "Ruble pay-as-you-go gateway, no subscription; catalog lists free/MiniMax-M3.1-Flash with no charge shown; free quota unconfirmed.",
      "sources": [
        "https://myapi.buzz/",
        "https://myapi.buzz/?ref=41a98df6",
        "https://myapi.buzz/api/status",
        "https://myapi.buzz/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:01.152Z",
      "terms": "Ruble pay-as-you-go gateway, no subscription; catalog lists free/MiniMax-M3.1-Flash with no charge shown; free quota unconfirmed.",
      "sources": [
        "https://myapi.buzz/",
        "https://myapi.buzz/?ref=41a98df6",
        "https://myapi.buzz/api/status",
        "https://myapi.buzz/cdn-cgi/scripts/5c5dd728/cloudflare-static/email-decode.min.js"
      ]
    },
    "docsUrl": "setup.html"
  },
  {
    "id": "moyuu",
    "name": "Moyuu",
    "url": "https://moyuu.cc/sign-up?aff=mqIv",
    "logo": "assets/moyuu-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-31",
    "rank": 7,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "73 public catalog entries and image group; warnings on concurrency/429 and model group changes. Free signup/recurring allowance unknown.",
    "offer": "73 public catalog entries and image group; warnings on concurrency/429 and model group changes. Free signup/recurring allowance unknown.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:01.346Z",
      "summary": "73 public catalog entries and image group; warnings on concurrency/429 and model group changes. Free signup/recurring allowance unknown.",
      "sources": [
        "https://moyuu.cc/",
        "https://moyuu.cc/sign-up?aff=mqIv",
        "https://moyuu.cc/api/status",
        "https://moyuu.cc/api/pricing",
        "https://moyuu.cc/static/js/vendor-ui-primitives.4cd924bc41.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:01.346Z",
      "terms": "73 public catalog entries and image group; warnings on concurrency/429 and model group changes. Free signup/recurring allowance unknown.",
      "sources": [
        "https://moyuu.cc/",
        "https://moyuu.cc/sign-up?aff=mqIv",
        "https://moyuu.cc/api/status",
        "https://moyuu.cc/api/pricing",
        "https://moyuu.cc/static/js/vendor-ui-primitives.4cd924bc41.js"
      ]
    }
  },
  {
    "id": "freepi",
    "name": "FREE-PI",
    "url": "https://freepi.ai/?ref=8y868hkq",
    "logo": "assets/freepi-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-31",
    "rank": 4,
    "kind": "terminal-agent",
    "protocol": [],
    "freeShape": "signup-credit",
    "noCard": false,
    "signupCredit": true,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Server-controlled daily allowance; one active CLI session/account. Referral gives both +5,000 credits/day for 30 days after first request with GitHub age >=30 days.",
    "offer": "Server-controlled daily allowance; one active CLI session/account. Referral gives both +5,000 credits/day for 30 days after first request with GitHub age >=30 days.",
    "guide": null,
    "featured": false,
    "directorySection": "Installed coding tools",
    "badges": [],
    "serviceType": "Installed coding tool",
    "installNeeded": true,
    "actionLabel": "Install",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:01.414Z",
      "summary": "Server-controlled daily allowance; one active CLI session/account. Referral gives both +5,000 credits/day for 30 days after first request with GitHub age >=30 days.",
      "sources": [
        "https://freepi.ai/",
        "https://freepi.ai/?ref=8y868hkq",
        "https://freepi.ai/api/status",
        "https://freepi.ai/docs/models-and-limits",
        "https://freepi.ai/docs/referrals",
        "https://freepi.ai/docs/getting-started",
        "https://registry.npmjs.org/free-pi-cli/latest"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:01.414Z",
      "terms": "Server-controlled daily allowance; one active CLI session/account. Referral gives both +5,000 credits/day for 30 days after first request with GitHub age >=30 days.",
      "sources": [
        "https://freepi.ai/",
        "https://freepi.ai/?ref=8y868hkq",
        "https://freepi.ai/api/status",
        "https://freepi.ai/docs/models-and-limits",
        "https://freepi.ai/docs/referrals",
        "https://freepi.ai/docs/getting-started",
        "https://registry.npmjs.org/free-pi-cli/latest"
      ]
    },
    "installCommand": "npx free-pi-cli@latest",
    "docsUrl": "https://www.npmjs.com/package/free-pi-cli"
  },
  {
    "id": "floodgate",
    "name": "FloodGate",
    "url": "https://floodgate.dev/sign-up?aff=nSWi",
    "logo": "assets/floodgate-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-29",
    "rank": 2,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "138 public pricing entries; prepaid pay-as-you-go text/image/video/audio/embedding routing. Free amount unconfirmed.",
    "offer": "138 public pricing entries; prepaid pay-as-you-go text/image/video/audio/embedding routing. Free amount unconfirmed.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:01.738Z",
      "summary": "138 public pricing entries; prepaid pay-as-you-go text/image/video/audio/embedding routing. Free amount unconfirmed.",
      "sources": [
        "https://floodgate.dev/",
        "https://floodgate.dev/sign-up?aff=nSWi",
        "https://floodgate.dev/api/status",
        "https://floodgate.dev/api/pricing",
        "https://floodgate.dev/static/js/vendor-ui-primitives.35b4b72f36.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:01.738Z",
      "terms": "138 public pricing entries; prepaid pay-as-you-go text/image/video/audio/embedding routing. Free amount unconfirmed.",
      "sources": [
        "https://floodgate.dev/",
        "https://floodgate.dev/sign-up?aff=nSWi",
        "https://floodgate.dev/api/status",
        "https://floodgate.dev/api/pricing",
        "https://floodgate.dev/static/js/vendor-ui-primitives.35b4b72f36.js"
      ]
    }
  },
  {
    "id": "fxqidian",
    "name": "fxqidian",
    "url": "https://fxqidian.de5.net/sign-up?aff=9t2R",
    "logo": "assets/fxqidian-logo.png",
    "status": "review",
    "flags": [],
    "addedAt": "2026-10-29",
    "rank": 5,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "glm-5.3-flash",
      "minimax-m3",
      "mimo-v2.6-flash",
      "minimaxai/minimax-m3.1-flash",
      "minimax-m3.1-flash",
      "step-5-preview",
      "glm-5.2",
      "deepseek-flash",
      "deepseek-v4.1-flash",
      "glm-5.3",
      "kimi-k3",
      "deepseek-v4-flash",
      "deepseek-v4-pro-0813",
      "sensenova-6.8-flash-lite",
      "sensenova-6.8-flash",
      "sensenova-u1.5-lite",
      "deepseek-v4-flash-0731",
      "moonshotai/kimi-k2.6"
    ],
    "modelsNote": "Provider-listed catalog IDs; model identity and inference have not been verified.",
    "blurb": "Signup settings conflict with a published registration-closure notice. Community access requires confirmation.",
    "offer": "Community notice advertises daily check-in, amount unconfirmed. GitHub/LinuxDO signup configured (LinuxDO trust level 1); password signup disabled. qidian7.top is a separate paid gateway.",
    "guide": null,
    "featured": false,
    "directorySection": "Needs review",
    "badges": [
      "Conflicting signup evidence",
      "Community conditions"
    ],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-17T12:31:53.462Z",
      "summary": "18 public catalog IDs; GitHub/LinuxDO and register enabled, password signup disabled. July 16 closure and June access-distribution warnings remain published. Current notice distinguishes community fxqidian.de5.net from separate paid qidian7.top; daily check-in amount unconfirmed.",
      "sources": [
        "https://fxqidian.de5.net/",
        "https://fxqidian.de5.net/sign-up?aff=9t2R",
        "https://fxqidian.de5.net/api/status",
        "https://fxqidian.de5.net/api/pricing",
        "https://fxqidian.de5.net/api/notice"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Signup configuration is enabled, but a July 16 closure notice remains published. Community access requires confirmation; provider also warns against distributing access.",
    "softwareNote": "Same software: New API / One API",
    "updatedAt": "2026-11-17"
  },
  {
    "id": "kiosapi",
    "name": "KiosAPI",
    "url": "https://kiosapi.com/sign-up?aff=84K1",
    "logo": "assets/kiosapi-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-29",
    "rank": 5,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "88 public pricing entries; discounted paid groups and manual top-up confirmation; some cheap groups described as unstable.",
    "offer": "88 public pricing entries; discounted paid groups and manual top-up confirmation; some cheap groups described as unstable.",
    "guide": null,
    "featured": false,
    "directorySection": "Paid / free allowance unconfirmed",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:01.900Z",
      "summary": "88 public pricing entries; discounted paid groups and manual top-up confirmation; some cheap groups described as unstable.",
      "sources": [
        "https://kiosapi.com/",
        "https://kiosapi.com/sign-up?aff=84K1",
        "https://kiosapi.com/api/status",
        "https://kiosapi.com/api/pricing",
        "https://kiosapi.com/static/js/vendor-ui-primitives.def9d1948d.js"
      ],
      "inference": "Not tested for inference"
    },
    "softwareNote": "Same software: New API / One API",
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:01.900Z",
      "terms": "88 public pricing entries; discounted paid groups and manual top-up confirmation; some cheap groups described as unstable.",
      "sources": [
        "https://kiosapi.com/",
        "https://kiosapi.com/sign-up?aff=84K1",
        "https://kiosapi.com/api/status",
        "https://kiosapi.com/api/pricing",
        "https://kiosapi.com/static/js/vendor-ui-primitives.def9d1948d.js"
      ]
    },
    "docsUrl": "setup.html"
  },
  {
    "id": "hyxapi",
    "name": "HyxAPI",
    "url": "https://hyxware.com/auth?mode=register&aff=ICTh",
    "logo": "assets/hyxapi-logo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-10-26",
    "rank": 7,
    "statusNote": "Home and signup fetch failed; maintainer already disabled.",
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Home and signup fetch failed; maintainer already disabled.",
    "offer": "Home and signup fetch failed; maintainer already disabled.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:02.268Z",
      "summary": "Home and signup fetch failed; maintainer already disabled.",
      "sources": [
        "https://hyxware.com/",
        "https://hyxware.com/auth?mode=register&aff=ICTh",
        "https://hyxware.com/api/status"
      ],
      "inference": "Not tested for inference"
    }
  },
  {
    "id": "xkiro",
    "name": "xKiro",
    "url": "https://xkiro.com/ref/GPTURPB",
    "logo": "assets/xkiro-logo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-26",
    "rank": 2,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "26 free models: 500K tokens/day, 1M/day after Telegram verification, as stated on homepage. Paid plans use five-hour/seven-day windows; wallet-billed models excluded.",
    "offer": "26 free models: 500K tokens/day, 1M/day after Telegram verification, as stated on homepage. Paid plans use five-hour/seven-day windows; wallet-billed models excluded.",
    "guide": null,
    "featured": false,
    "directorySection": "Recurring free offers",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:02.390Z",
      "summary": "26 free models: 500K tokens/day, 1M/day after Telegram verification, as stated on homepage. Paid plans use five-hour/seven-day windows; wallet-billed models excluded.",
      "sources": [
        "https://xkiro.com/",
        "https://xkiro.com/ref/GPTURPB",
        "https://xkiro.com/api/status",
        "https://xkiro.com/docs"
      ],
      "inference": "Not tested for inference"
    },
    "check": {
      "level": "checked",
      "siteLive": true,
      "signupExists": true,
      "termsDocumented": true,
      "checkedAt": "2026-11-16T07:22:02.390Z",
      "terms": "26 free models: 500K tokens/day, 1M/day after Telegram verification, as stated on homepage. Paid plans use five-hour/seven-day windows; wallet-billed models excluded.",
      "sources": [
        "https://xkiro.com/",
        "https://xkiro.com/ref/GPTURPB",
        "https://xkiro.com/api/status",
        "https://xkiro.com/docs"
      ]
    },
    "docsUrl": "https://xkiro.com/docs"
  },
  {
    "id": "gorouter",
    "name": "GoRouter",
    "url": null,
    "logo": "assets/gorouterlogo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-08-22",
    "rank": 5,
    "kind": "unknown",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "No signup/provider URL captured in inventory; online research cannot identify current endpoint reliably.",
    "offer": "No signup/provider URL captured in inventory; online research cannot identify current endpoint reliably.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway (historical)",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:02.815Z",
      "summary": "No signup/provider URL captured in inventory; online research cannot identify current endpoint reliably.",
      "sources": [],
      "inference": "Not tested for inference"
    },
    "statusNote": "No signup/provider URL captured in inventory; online research cannot identify current endpoint reliably."
  },
  {
    "id": "inference",
    "name": "Inference AI",
    "url": "https://inference.uno/onboarding?ref=5D02E248",
    "logo": "assets/inference-logo.svg",
    "status": "off",
    "flags": [],
    "addedAt": "2026-09-29",
    "rank": 8,
    "kind": "unknown",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "Home and signup connections failed; no current offer or usable API verified.",
    "offer": "Home and signup connections failed; no current offer or usable API verified.",
    "guide": "https://inference-ai.vercel.app/",
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:02.870Z",
      "summary": "Home and signup connections failed; no current offer or usable API verified.",
      "sources": [
        "https://inference.uno/",
        "https://inference.uno/onboarding?ref=5D02E248",
        "https://inference.uno/api/status"
      ],
      "inference": "Not tested for inference"
    },
    "statusNote": "Home and signup connections failed; no current offer or usable API verified."
  },
  {
    "id": "tabi",
    "name": "TaBi",
    "url": null,
    "logo": "assets/gorouterlogo.png",
    "status": "off",
    "flags": [],
    "addedAt": "2026-08-22",
    "rank": 16,
    "kind": "unknown",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": null,
    "blurb": "No provider URL captured; current provider identity/offer cannot be sourced safely.",
    "offer": "No provider URL captured; current provider identity/offer cannot be sourced safely.",
    "guide": null,
    "featured": false,
    "directorySection": "Disabled",
    "badges": [],
    "serviceType": "Hosted API gateway (historical)",
    "installNeeded": false,
    "actionLabel": "Get started",
    "evidence": {
      "checkedAt": "2026-11-16T07:22:03.013Z",
      "summary": "No provider URL captured; current provider identity/offer cannot be sourced safely.",
      "sources": [],
      "inference": "Not tested for inference"
    },
    "statusNote": "No provider URL captured; current provider identity/offer cannot be sourced safely."
  },
  {"id":"linuxcache","name":"LinuxCache","url":"https://api.linuxcache.bond/sign-up?aff=QCCa","logo":"assets/gorouterlogo.png","status":"review","statusNote":"Listing details were supplied by the directory owner; website availability, feature claims, pricing and inference have not been independently checked.","flags":[],"addedAt":"2026-12-22","rank":99,"recentListing":true,"kind":"gateway","protocol":[],"freeShape":"unknown","noCard":false,"signupCredit":false,"inviteOnly":false,"models":["OpenAI","Claude","Gemini","DeepSeek","Qwen","Llama"],"modelsNote":"Provider families supplied for this listing; exact model IDs and availability are not documented.","blurb":"LinuxCache is described as a unified API gateway and admin dashboard for AI applications, using one standard protocol across OpenAI, Claude, Gemini, DeepSeek, Qwen and Llama providers.","offer":"The supplied overview highlights claimed millisecond response times, multi-region routing, load balancing, rate limits and cost tracking. It also describes API, SDK, CLI and docs access, multi-protocol support, high concurrency, pay-as-you-go billing with monitoring, team permissions, and open-source self-hosting. Pricing, scale, technical details, availability and inference have not been independently verified.","featured":false,"directorySection":"More API gateways: terms need evidence","badges":["Multi-protocol","Open source"],"serviceType":"Unified AI API gateway","installNeeded":false,"actionLabel":"Get started","gatewayFeatures":["The supplied overview claims millisecond response times and multi-region routing with load balancing.","It describes rate limits, cost tracking and real-time usage monitoring.","API, SDK, CLI, documentation and multiple protocol options are listed.","Team permissions and open-source, self-hosted extensibility are described."],"evidence":{"summary":"The listing overview and provider families were supplied by the directory owner. Website availability, pricing, scale, performance, feature availability and inference have not been independently verified.","sources":["https://api.linuxcache.bond/sign-up?aff=QCCa"],"inference":"Not tested for inference"},"newListing":{"ownerSubmitted":true,"submittedAt":"2026-12-22","accountPath":"https://api.linuxcache.bond/sign-up?aff=QCCa","sources":["https://api.linuxcache.bond/sign-up?aff=QCCa"]}}

  ,{
    "id": "eazydata",
    "name": "EazyData API",
    "url": "https://eazydata.org/sign-up?aff=1reR",
    "logo": "assets/eazydata-logo.png",
    "status": "review",
    "statusNote": "Owner-supplied overview; availability, feature claims, pricing and inference have not been independently verified.",
    "flags": [],
    "addedAt": "2026-12-23",
    "rank": 99,
    "recentListing": true,
    "kind": "gateway",
    "protocol": ["openai", "anthropic", "gemini"],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": ["OpenAI", "Claude", "Gemini", "DeepSeek", "Qwen", "Llama"],
    "modelsNote": "Provider families from the supplied overview; exact model versions and availability are unverified.",
    "blurb": "EazyData API is described as a unified AI gateway for OpenAI, Claude, Gemini, DeepSeek, Qwen and Llama, with centralized API access, usage, costs and team permissions.",
    "offer": "Pay-as-you-go billing with real-time usage monitoring is described in the supplied overview. Prices, free credits, exact model versions and service guarantees are not specified.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": ["Multi-protocol", "Open source", "Referral"],
    "serviceType": "Unified AI API gateway",
    "installNeeded": false,
    "actionLabel": "Get started",
    "gatewayFeatures": [
      "The supplied overview describes OpenAI-, Claude- and Gemini-compatible routes, plus API, SDK, CLI and documentation access.",
      "It claims optimized networking, millisecond response times, high concurrency, automatic load balancing and multi-region deployment.",
      "It describes rate limiting, cost tracking, real-time analytics, enterprise-grade security and team permission management.",
      "Open-source, community-driven, self-hosted extensibility is claimed; detailed security and hosting requirements are not provided.",
      "Configure API keys, channels and permissions; connect applications through compatible routes; monitor usage, costs and performance."
    ],
    "evidence": {
      "summary": "Owner-supplied overview. Availability, pricing, scale, performance, security, self-hosting and inference have not been independently verified.",
      "sources": ["https://eazydata.org/sign-up?aff=1reR"],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "ownerSubmitted": true,
      "submittedAt": "2026-12-23",
      "accountPath": "https://eazydata.org/sign-up?aff=1reR",
      "sources": ["https://eazydata.org/sign-up?aff=1reR"]
    }
  },
  {
    "id": "kekeai",
    "name": "Keke AI",
    "url": "https://api.keketoken.com/register?aff=eP2d",
    "logo": "assets/gorouterlogo.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-26",
    "rank": 100,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "The listing describes 30+ providers. Individual model IDs and availability are unverified.",
    "blurb": "Keke AI connects you to models from 30+ LLM providers through one API. To switch to Keke AI, change the base URL in your client.",
    "offer": "Check the dashboard for the base URL, pricing and usage limits.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral"
    ],
    "serviceType": "AI API Gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-26T13:02:00Z",
      "summary": "The Keke AI registration form loaded. Provider coverage and setup instructions come from the supplied overview.",
      "sources": [
        "https://api.keketoken.com/register?aff=eP2d"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://api.keketoken.com/register?aff=eP2d",
      "checkedAt": "2026-12-26T13:02:00Z",
      "sources": [
        "https://api.keketoken.com/register?aff=eP2d"
      ]
    }
  },
  {
    "id": "slexer",
    "name": "Slexer",
    "url": "https://slexer.in/r/SLX7316",
    "logo": "assets/slexer.png",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-26",
    "rank": 100,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "Claude",
      "OpenAI",
      "DeepSeek",
      "Gemini",
      "Grok",
      "Meta",
      "Mistral",
      "Qwen"
    ],
    "modelsNote": "These are advertised model families and providers. Availability can vary by plan.",
    "blurb": "Slexer advertises free and low-cost access to models such as Claude, Gemini and DeepSeek through one gateway.",
    "offer": "Slexer directs users to Discord for support, updates, extra tokens and higher limits. Check current terms before relying on free access.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Referral"
    ],
    "serviceType": "AI API Gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "gatewayFeatures": [
      "Slexer advertises fast routing and access to exclusive frontier models. Routing speed and claims of unrestricted access have not been independently verified."
    ],
    "evidence": {
      "checkedAt": "2026-12-26T13:02:00Z",
      "summary": "The supplied referral link opened the Slexer playground. Pricing, limits and performance are unverified.",
      "sources": [
        "https://slexer.in/r/SLX7316"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://slexer.in/r/SLX7316",
      "checkedAt": "2026-12-26T13:02:00Z",
      "sources": [
        "https://slexer.in/r/SLX7316"
      ]
    }
  },
  {
    "id": "threerouter",
    "name": "ThreeRouter",
    "url": "https://www.threerouter.com/register?aff=JFSEE6WJFQPE",
    "logo": "assets/three-router-logo.webp",
    "status": "live",
    "flags": [],
    "addedAt": "2026-10-26",
    "returnedAt": "2026-12-26",
    "rank": 100,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [],
    "modelsNote": "The registration page does not list individual models.",
    "blurb": "ThreeRouter is an AI API gateway. Register to find the API endpoint, create a key and see available models in the dashboard.",
    "offer": "Check the dashboard for current pricing and usage limits.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Back",
      "Referral"
    ],
    "serviceType": "AI API Gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-26T13:01:00Z",
      "summary": "The ThreeRouter account creation form loaded. Account access and free allowances are unverified.",
      "sources": [
        "https://www.threerouter.com/register?aff=JFSEE6WJFQPE"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://www.threerouter.com/register?aff=JFSEE6WJFQPE",
      "checkedAt": "2026-12-26T13:01:00Z",
      "sources": [
        "https://www.threerouter.com/register?aff=JFSEE6WJFQPE"
      ]
    }
  },
  {
    "id": "chatflowsai",
    "name": "ChatflowsAI",
    "url": "https://ai.chatflowsai.com/affiliate",
    "logo": "assets/chatflowsai.jpg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-20",
    "returnedAt": "2026-12-26",
    "rank": 100,
    "recentListing": true,
    "kind": "gateway",
    "protocol": ["openai"],
    "freeShape": "unknown",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "GPT-6.3 Astra",
      "Gemini",
      "Antigravity"
    ],
    "modelsNote": "GPT 6.3 Astra is reported as currently working by the directory owner. Inference has not been independently tested.",
    "modelStatus": "working",
    "modelSpotlight": "GPT 6.3 Astra",
    "blurb": "ChatflowsAI turns AI subscriptions into a single API for multiple providers and supports session persistence.",
    "offer": "Sign in to view the affiliate page. Pricing, free allowances and rate limits are unconfirmed.",
    "featured": false,
    "directorySection": "More API gateways: terms need evidence",
    "badges": [
      "Back"
    ],
    "serviceType": "Subscription-to-API platform",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "evidence": {
      "checkedAt": "2026-12-26T13:01:00Z",
      "summary": "The affiliate page redirected signed-out visitors to ChatflowsAI login. GPT 6.3 Astra is owner-reported as currently working; inference has not been independently tested.",
      "sources": [
        "https://ai.chatflowsai.com/affiliate"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://ai.chatflowsai.com/affiliate",
      "checkedAt": "2026-12-26T13:01:00Z",
      "sources": [
        "https://ai.chatflowsai.com/affiliate"
      ]
    }
  },
  {
    "id": "salgrouter",
    "name": "Salgrouter",
    "url": "https://api.ai.salgr.top/router/?ref=cs7eEE4t",
    "logo": "assets/salgrouter.svg",
    "status": "live",
    "flags": [],
    "addedAt": "2026-12-27",
    "rank": 11,
    "recentListing": true,
    "kind": "gateway",
    "protocol": [
      "openai"
    ],
    "authType": "api-key",
    "freeShape": "free-tier",
    "noCard": false,
    "signupCredit": false,
    "inviteOnly": false,
    "models": [
      "Gemini",
      "DeepSeek",
      "Qwen",
      "GPT-OSS",
      "Claude",
      "Kimi",
      "Gemma",
      "Particle-1",
      "Nemotron 3.5 Lightning",
      "Nemotron 3 Nano Omni"
    ],
    "modelsNote": "The catalog lists Particle-1, Nemotron 3.5 Lightning and Nemotron 3 Nano Omni as free. Check current prices and uptime before choosing a model.",
    "blurb": "SmartRouter picks a low-latency model near your target intelligence score. For example, smartrouter-50 matches scores from 46 to 54.",
    "offer": "You pay the rate of the model that answers. SmartRouter can select a paid model even when free options are available.",
    "featured": false,
    "directorySection": "Conditional / community free",
    "badges": [
      "Referral"
    ],
    "serviceType": "AI API Gateway",
    "installNeeded": false,
    "actionLabel": "Get Started",
    "gatewayFeatures": [
      "Set the model to smartrouter-N, where N is a score from 0 to 100 on the Artificial Analysis Intelligence Index.",
      "SmartRouter looks within ±4 points of your target and favors the lowest latency at a suitable reasoning level. If a model fails to respond, it tries the next candidate.",
      "Check the request logs or the X-Salgrouter-Model response header to see which model answered.",
      "For community rewards, link Telegram through the bot, subscribe to Synapse and join “Chat нищеты но Клод сбежал”."
    ],
    "evidence": {
      "checkedAt": "2026-12-27T14:15:00Z",
      "summary": "The public page describes an OpenAI-compatible gateway and SmartRouter. Free model examples come from the supplied catalog. Availability and pricing are unverified.",
      "sources": [
        "https://api.ai.salgr.top/router/?ref=cs7eEE4t"
      ],
      "inference": "Not tested for inference"
    },
    "newListing": {
      "siteLive": true,
      "accountPath": "https://api.ai.salgr.top/router/?ref=cs7eEE4t",
      "checkedAt": "2026-12-27T14:15:00Z",
      "sources": [
        "https://api.ai.salgr.top/router/?ref=cs7eEE4t"
      ]
    }
  }
];
