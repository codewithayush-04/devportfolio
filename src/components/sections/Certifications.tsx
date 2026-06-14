import { useState } from "react";
import { FaDownload, FaExternalLinkAlt, FaEye, FaCertificate } from "react-icons/fa";
import Modal from "../ui/Modal";
import {
  certifications,
  certCategories,
  type CertCategory,
  type Certification,
} from "../../data/certifications";
import { cn } from "../../utils/helpers";

interface CertificationsProps {
  compact?: boolean;
}

export default function Certifications({ compact: _compact }: CertificationsProps) {
  const [filter, setFilter] = useState<CertCategory | "all">("all");
  const [selected, setSelected] = useState<Certification | null>(null);

  const isPdf = (url: string) => url.toLowerCase().endsWith(".pdf");

  const filtered =
    filter === "all"
      ? certifications
      : certifications.filter((c) => c.category === filter);

  return (
    <>
      <div className="mb-5 flex flex-wrap gap-2">
        <button
          onClick={() => setFilter("all")}
          className={cn(
            "rounded-lg px-3 py-1.5 text-sm font-medium cursor-pointer",
            filter === "all" ? "bg-primary text-white" : "btn-secondary py-1.5"
          )}
        >
          All
        </button>
        {certCategories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setFilter(cat.id)}
            className={cn(
              "rounded-lg px-3 py-1.5 text-sm font-medium cursor-pointer",
              filter === cat.id ? "bg-primary text-white" : "btn-secondary py-1.5"
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {filtered.map((cert) => (
          <div key={cert.id} className="card-hover overflow-hidden p-0">
            <button
              type="button"
              onClick={() => setSelected(cert)}
              className="relative block h-32 w-full overflow-hidden cursor-pointer"
            >
              {isPdf(cert.image) ? (
                <div className="flex h-full w-full items-center justify-center bg-[#12121a]">
                  <FaCertificate className="h-10 w-10 text-primary" />
                </div>
              ) : (
                <img src={cert.image} alt={cert.title} className="h-full w-full object-cover" loading="lazy" />
              )}
              <span className="absolute inset-0 flex items-center justify-center bg-black/0 hover:bg-black/30 transition-colors">
                <FaEye className="h-5 w-5 text-white opacity-0 hover:opacity-100" />
              </span>
            </button>
            <div className="p-4">
              <h4 className="text-sm font-semibold">{cert.title}</h4>
              <p className="mt-1 text-xs text-slate-500">
                {cert.issuer} · {cert.date}
              </p>
              <div className="mt-3 flex gap-2">
                {cert.verifyUrl && (
                  <a href={cert.verifyUrl} target="_blank" rel="noopener noreferrer" className="btn-secondary py-1.5 text-xs flex-1 justify-center">
                    <FaExternalLinkAlt className="h-3 w-3" /> Verify
                  </a>
                )}
                {cert.downloadUrl && (
                  <a href={cert.downloadUrl} className="btn-secondary py-1.5 text-xs flex-1 justify-center">
                    <FaDownload className="h-3 w-3" /> Download
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <Modal isOpen={!!selected} onClose={() => setSelected(null)} title={selected?.title}>
        {selected &&
          (isPdf(selected.image) ? (
            <iframe
              src={selected.image}
              title={selected.title}
              className="h-[70vh] w-full rounded-xl border-0"
            />
          ) : (
            <img src={selected.image} alt={selected.title} className="w-full rounded-xl" />
          ))}
      </Modal>
    </>
  );
}
