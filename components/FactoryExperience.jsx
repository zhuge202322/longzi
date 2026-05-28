"use client";

import { CalendarDays, Factory, Play, ShieldCheck } from "lucide-react";
import { useMemo, useState } from "react";

const iconMap = {
  factory: Factory,
  quality: ShieldCheck,
  exhibitions: CalendarDays
};

export default function FactoryExperience({
  factoryCapabilities,
  factoryVideos,
  certifications,
  exhibitions,
  whyChoose,
  compact = false
}) {
  const [activeKey, setActiveKey] = useState("factory");

  const panels = useMemo(() => {
    const factoryItems = [
      ...factoryVideos.map((item) => ({
        ...item,
        kind: "video",
        badge: "Video"
      })),
      ...factoryCapabilities.map((item) => ({
        ...item,
        kind: "image",
        badge: item.no
      }))
    ];

    return [
      {
        key: "factory",
        label: "Factory Flow",
        title: "Real workshop flow from material preparation to finishing",
        description:
          "Yankun's factory materials now show raw material staging, hardware forming, semi-finished areas, powder coating and packing support for B2B orders.",
        bullets: [
          "Wire, tube and mesh manufacturing for storage, kitchen, pet and outdoor products",
          "Powder coating and finish planning for channel-specific color programs",
          "Order staging for catalog models, OEM samples and private-label batches"
        ],
        items: factoryItems
      },
      {
        key: "quality",
        label: "Quality System",
        title: "Certified quality management with export-ready inspection",
        description:
          "The new certificate materials support a stronger trust section and explain how sampling, inspection and packing are managed before shipment.",
        bullets: whyChoose.slice(0, 4),
        items: certifications.map((item) => ({
          ...item,
          kind: "certificate",
          description: `${item.issuer} · ${item.year}`,
          badge: item.year
        }))
      },
      {
        key: "exhibitions",
        label: "Exhibitions",
        title: "Seven exhibition records across domestic and export channels",
        description:
          "Yankun's booth photos now support a richer buyer-facing story, covering household goods, cross-border e-commerce, factory and hardware fairs.",
        bullets: [
          "Canton Fair and cross-border e-commerce buyer conversations",
          "Domestic factory expos for wholesale and regional sourcing",
          "Product display across bathroom, storage, kitchen, pet and mesh rack categories"
        ],
        items: exhibitions.map((item) => ({
          ...item,
          kind: "image",
          description: `${item.city} · ${item.theme}`,
          badge: item.date
        }))
      }
    ];
  }, [certifications, exhibitions, factoryCapabilities, factoryVideos, whyChoose]);

  const activePanel = panels.find((panel) => panel.key === activeKey) ?? panels[0];
  const ActiveIcon = iconMap[activePanel.key] ?? Factory;

  return (
    <div className={`factory-experience${compact ? " compact-experience" : ""}`}>
      <div className="experience-intro">
        <div>
          <p className="eyebrow">Factory Materials</p>
          <h2>Verified content from the new Yankun website material package</h2>
        </div>
        <div className="experience-tabs" role="tablist" aria-label="Factory material categories">
          {panels.map((panel) => {
            const TabIcon = iconMap[panel.key] ?? Factory;
            return (
              <button
                aria-selected={activeKey === panel.key}
                className={activeKey === panel.key ? "active" : ""}
                key={panel.key}
                onClick={() => setActiveKey(panel.key)}
                role="tab"
                type="button"
              >
                <TabIcon size={16} aria-hidden="true" />
                {panel.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="experience-panel" key={activePanel.key}>
        <div className="experience-summary">
          <span className="panel-icon">
            <ActiveIcon size={20} aria-hidden="true" />
          </span>
          <div>
            <h3>{activePanel.title}</h3>
            <p>{activePanel.description}</p>
          </div>
        </div>

        <div className="experience-notes" aria-label={`${activePanel.label} highlights`}>
          {activePanel.bullets.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>

        <div className="experience-gallery">
          <div className="experience-grid">
            {activePanel.items.map((item) => (
              <article className={`experience-card ${item.kind}`} key={`${activePanel.key}-${item.title}`} tabIndex={0}>
                <div className="experience-media">
                  {item.kind === "video" ? (
                    <>
                      <video autoPlay loop muted playsInline poster={item.poster} preload="metadata" src={item.video} />
                      <span className="play-chip">
                        <Play size={14} aria-hidden="true" />
                        Video
                      </span>
                    </>
                  ) : (
                    <img src={item.image} alt={item.title} />
                  )}
                </div>
                <div className="experience-card-body">
                  <span>{item.badge}</span>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
