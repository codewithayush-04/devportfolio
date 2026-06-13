import { services } from "../../data/services";

interface ServicesProps {
  compact?: boolean;
}

export default function Services({ compact: _compact }: ServicesProps) {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {services.map((service) => (
        <div key={service.id} className="card-hover">
          <div className="mb-3 flex items-center gap-2">
            <service.icon className="h-4 w-4 text-primary" />
            <h3 className="text-sm font-semibold">{service.title}</h3>
          </div>
          <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-400">
            {service.description}
          </p>
        </div>
      ))}
    </div>
  );
}
