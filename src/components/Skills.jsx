import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Code2, 
  Laptop, 
  Wifi, 
  Check, 
  ExternalLink, 
  Play, 
  Server, 
  HardDrive,
  Activity,
  Layers,
  Wrench,
  Sparkles
} from 'lucide-react';

const GithubIcon = ({ className = "w-5 h-5" }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

export default function Skills() {
  const [activeTab, setActiveTab] = useState('t480');
  const [terminalOutput, setTerminalOutput] = useState('ready');

  const skillsCategories = [
    {
      id: 'software',
      title: 'Programming & LLM Automation',
      icon: Code2,
      description: 'Algorithm design, modular architectures, and AI model orchestration runtimes.',
      skills: [
        { name: 'C++ Programming & Boilerplates', level: 'Advanced', detail: 'Modern C++ (17/20), memory pointers, modular template scaffolding, algorithmic efficiency' },
        { name: 'Python Scripting for LLMs', level: 'Specialist', detail: 'Local & Cloud LLM pipelines, prompt engineering, structured JSON validation, API workflows' },
        { name: 'Bash & Shell Scripting', level: 'Proficient', detail: 'Automated deployment, cron scheduling, hardware telemetry logging' },
        { name: 'Git & Version Control', level: 'Proficient', detail: 'Branching models, bug report triage, PR reviews' }
      ]
    },
    {
      id: 'systems',
      title: 'Operating Systems & Linux Mastery',
      icon: Terminal,
      description: 'System-level customization, desktop environments, and kernel-level configurations.',
      skills: [
        { name: 'Zorin OS Customization', level: 'Specialist', detail: 'Custom styling, systemd optimization, performance tuning for resource-constrained systems' },
        { name: 'Deepin Linux Customization', level: 'Specialist', detail: 'DDE aesthetics, dock tweaking, font rendering enhancements, custom desktop configs' },
        { name: 'Dual-Boot System Architecture', level: 'Expert', detail: 'GRUB EFI management, partition isolation, bitlocker-friendly multi-boot setups' },
        { name: 'Linux Terminal & CLI Tools', level: 'Advanced', detail: 'htop, lshw, journalctl, sysctl tuning, package compilation' }
      ]
    },
    {
      id: 'hardware',
      title: 'Low-Level Hardware & Diagnostics',
      icon: Laptop,
      description: 'Bench diagnostics, component-level troubleshooting, and thermal calibration.',
      skills: [
        { name: 'Lenovo ThinkPad T480 Mastery', level: 'Daily Driver', detail: 'Dual-battery bridge system tuning, thunderbolt firmware maintenance, thermal repasting' },
        { name: 'Low-Level Hardware Diagnostics', level: 'Advanced', detail: 'Memory timing testing (MemTest86), NVMe SMART health inspection, VRM thermal analysis' },
        { name: 'BIOS / UEFI Configuration', level: 'Advanced', detail: 'Secure Boot policies, virtualization flags (VT-x/VT-d), power management states' },
        { name: 'Hardware Bug Analysis', level: 'Specialist', detail: 'Trace analysis, reproducible crash diagnosis, hardware fault documentation' }
      ]
    },
    {
      id: 'networking',
      title: 'Networking & Telecommunications',
      icon: Wifi,
      description: 'Optical Network Terminal setup, packet routing, and perimeter network control.',
      skills: [
        { name: 'Huawei ONT Router Configuration', level: 'Specialist', detail: 'Optical terminal provisioning, PPPoE credentials, GPON status telemetry' },
        { name: 'VLANs & Subnet Masking', level: 'Proficient', detail: 'Isolated guest subnets, laboratory equipment segregation' },
        { name: 'Port Forwarding & Firewalling', level: 'Advanced', detail: 'NAT traversal, stateful inspection rules, DDoS mitigation thresholds' },
        { name: 'QoS & Low-Latency Routing', level: 'Advanced', detail: 'Traffic shaping prioritizing gaming & real-time communication packets' }
      ]
    }
  ];

  // Interactive diagnostic CLI simulator commands
  const terminalCommands = {
    t480: `$ sudo dmidecode -t system | grep -E "Product Name|Family"
Product Name: ThinkPad T480
Family: ThinkPad
OS: Dual-Boot [Zorin OS 17 Pro / Windows 11 Enterprise]
CPU: Intel Core i5/i7 (8th Gen Quad-Core, 8 Threads)
Memory: 32GB DDR4-2400 dual-channel (Tested via MemTest86: 0 errors)
Storage: 1TB NVMe PCIe Gen3 (Health: 99% SMART clean)
Power: Dual Battery PowerBridge System (Active / Healthy)
Thermal Status: Noctua NT-H2 repasted, idle: 38°C, load: 72°C`,

    ont: `$ huawei-ont-cli --inspect-gateway 192.168.100.1
[CONNECTED] Huawei EchoLife HG8245H GPON ONT
Optical Signal Power: -19.42 dBm (Optimal Range: -8 to -27 dBm)
Link Status: Up (GPON 1.25Gbps Up / 2.5Gbps Down)
WAN Mode: Route (PPPoE Encapsulated + Dynamic IPv4/IPv6 Dual Stack)
VLAN Mapping: VLAN 10 (High-Speed Internet), VLAN 20 (Management)
QoS Engine: Active [Priority queues configured for gaming & voice packets]
Port Forwarding: Active [Local dev environments & remote diagnostics enabled]`,

    llm: `$ python3 -m llm_pipeline.runner --model gemini-pro --runtime isolated
[INFO] Initializing Python sandbox execution environment...
[INFO] Memory boundary: 512MB / CPU limit: 2 cores
[AGENT] System Prompt loaded: "Hardware Bug Analysis & Automated C++ Scaffolder"
[QUERY] Analyzing segmentation fault trace in T480 memory controller...
[LLM OUTPUT] Root cause: Buffer boundary condition in DMA pointer arithmetic.
[AUTO-FIX] Generating patched C++ header boilerplate with bounded iterators.
[VALIDATION] Test suites executed: 14/14 passed. Exit code 0.`
  };

  return (
    <section id="skills" className="py-16 sm:py-24 bg-[#121212] relative border-t border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-6">
          <div>
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-neutral-400 mb-2">
              <span className="text-white">//</span> 02. Technical Architecture & Engineering
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight">
              Technical Stack & System Skills
            </h2>
            <p className="mt-2 text-xs sm:text-sm text-neutral-400 max-w-xl">
              From low-level Lenovo ThinkPad diagnostics and custom Linux environments to automated Python pipelines for LLMs and optical network administration.
            </p>
          </div>

          {/* GitHub Spotlight Card */}
          <a
            href="https://github.com/syvox-max"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 p-3 bg-neutral-900/90 hover:bg-neutral-850 border border-neutral-800 hover:border-neutral-700 rounded-xl transition group shadow-md w-full sm:w-auto"
          >
            <div className="w-10 h-10 rounded-lg bg-black border border-neutral-700 flex items-center justify-center text-white group-hover:scale-105 transition shrink-0">
              <GithubIcon className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-mono font-semibold text-white">github.com/syvox-max</span>
                <ExternalLink className="w-3 h-3 text-neutral-400 group-hover:text-white transition" />
              </div>
              <span className="text-[11px] text-neutral-400 block font-mono">
                Hardware & Software Bug Analysis
              </span>
            </div>
          </a>
        </div>

        {/* 4 Categorized Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6 mb-8 sm:mb-12">
          {skillsCategories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-[#171717] border border-neutral-800 rounded-2xl p-5 sm:p-6 hover:border-neutral-700 transition shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-white">{cat.title}</h3>
                      <p className="text-xs text-neutral-400">{cat.description}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mt-4 sm:mt-5">
                    {cat.skills.map((skill, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3 rounded-xl bg-neutral-900/60 border border-neutral-800/80 hover:border-neutral-700 transition"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="text-xs sm:text-sm font-semibold text-neutral-200">
                            {skill.name}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/10 text-neutral-300 font-medium shrink-0">
                            {skill.level}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-400 leading-relaxed">
                          {skill.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* ========================================================================= */}
        {/* INTERACTIVE WORKBENCH: ThinkPad T480 & ONT Terminal Inspector             */}
        {/* ========================================================================= */}
        <div className="bg-[#141414] border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl">
          {/* Terminal Title Bar */}
          <div className="bg-[#1a1a1a] px-3.5 sm:px-4 py-3 border-b border-neutral-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 overflow-hidden">
              <div className="flex items-center gap-1.5 mr-2 shrink-0">
                <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-red-500/80 inline-block" />
                <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-amber-500/80 inline-block" />
                <span className="w-2.5 sm:w-3 h-2.5 sm:h-3 rounded-full bg-emerald-500/80 inline-block" />
              </div>
              <span className="text-xs font-mono font-medium text-neutral-300 flex items-center gap-1.5 truncate">
                <Terminal className="w-3.5 h-3.5 text-neutral-400 shrink-0" />
                <span className="truncate">ghullam@thinkpad-t480: ~ // live-telemetry</span>
              </span>
            </div>

            {/* Terminal Command Presets */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar max-w-full pb-1 sm:pb-0">
              {[
                { id: 't480', label: 'ThinkPad T480' },
                { id: 'ont', label: 'Huawei ONT' },
                { id: 'llm', label: 'Python LLM' },
              ].map((cmd) => (
                <button
                  key={cmd.id}
                  onClick={() => setActiveTab(cmd.id)}
                  className={`px-2.5 xs:px-3 py-1 text-xs font-mono rounded-lg transition whitespace-nowrap shrink-0 ${
                    activeTab === cmd.id
                      ? 'bg-white text-black font-semibold'
                      : 'bg-neutral-800 text-neutral-400 hover:text-white'
                  }`}
                >
                  {cmd.label}
                </button>
              ))}
            </div>
          </div>

          {/* Terminal Screen Body */}
          <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs md:text-sm text-neutral-300 bg-[#0e0e0e] overflow-x-auto leading-relaxed">
            <pre className="whitespace-pre-wrap font-mono text-emerald-400/90 selection:bg-emerald-500 selection:text-black break-words">
              {terminalCommands[activeTab]}
            </pre>
            <div className="mt-4 flex items-center gap-2 text-neutral-500 text-[10px] sm:text-xs">
              <span className="animate-pulse text-emerald-400 font-bold shrink-0">●</span>
              <span>Hardware & software diagnostics verified under Zorin OS & ThinkPad T480 architecture</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
