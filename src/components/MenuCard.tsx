import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface MenuItemProps {
  name: string;
  description?: string;
  price?: string;
  prices?: Record<string, string>;
}

interface MenuSectionProps {
  title: string;
  icon?: ReactNode;
  items: MenuItemProps[];
  note?: string;
  priceColumns?: string[];
}

interface MenuCardProps {
  title: string;
  subtitle?: string;
  sections: MenuSectionProps[];
  className?: string;
}

const MenuItem = ({ name, description, price }: MenuItemProps) => (
  <div className="flex justify-between items-start py-3 border-b border-dashed border-border/50 last:border-b-0 group">
    <div className="flex-1 min-w-0">
      <h4 className="font-heading font-medium text-foreground group-hover:text-accent transition-colors">
        {name}
      </h4>
      {description && (
        <p className="text-muted-foreground text-sm mt-1">{description}</p>
      )}
    </div>
    {price ? (
      <span className="font-heading font-semibold text-accent ml-4 shrink-0">{price}</span>
    ) : (
      <div className="w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center ml-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="w-2 h-2 bg-accent rounded-full" />
      </div>
    )}
  </div>
);

const TableSection = ({ title, icon, items, note, priceColumns }: MenuSectionProps) => (
  <div className="mb-8 last:mb-0">
    <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-accent/30">
      {icon && <span className="text-accent">{icon}</span>}
      <h3 className="font-heading font-semibold text-lg uppercase tracking-wider text-accent">
        {title}
      </h3>
    </div>
    <div className="overflow-x-auto -mx-2 px-2">
      <table className="w-full">
        <thead>
          <tr className="border-b border-border/50">
            <th className="text-left py-2 pr-3 font-heading font-medium text-muted-foreground text-xs uppercase tracking-wider"></th>
            {priceColumns?.map((col) => (
              <th key={col} className="text-center py-2 px-2 font-heading font-medium text-muted-foreground text-xs uppercase tracking-wider whitespace-nowrap">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {items.map((item, idx) => (
            <tr key={idx} className="border-b border-dashed border-border/50 last:border-b-0 group">
              <td className="py-2.5 pr-3">
                <span className="font-heading font-medium text-foreground group-hover:text-accent transition-colors text-sm">
                  {item.name}
                </span>
                {item.description && (
                  <p className="text-muted-foreground text-xs mt-0.5">{item.description}</p>
                )}
              </td>
              {priceColumns?.map((col) => (
                <td key={col} className="text-center py-2.5 px-2 whitespace-nowrap">
                  <span className={`font-heading text-sm ${item.prices?.[col] ? 'font-semibold text-accent' : 'text-muted-foreground'}`}>
                    {item.prices?.[col] || '—'}
                  </span>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {note && (
      <p className="text-xs text-muted-foreground italic mt-4 pl-4 border-l-2 border-gold/30">
        {note}
      </p>
    )}
  </div>
);

const MenuSection = ({ title, icon, items, note, priceColumns }: MenuSectionProps) => {
  if (priceColumns && priceColumns.length > 0) {
    return <TableSection title={title} icon={icon} items={items} note={note} priceColumns={priceColumns} />;
  }

  return (
    <div className="mb-8 last:mb-0">
      <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-accent/30">
        {icon && <span className="text-accent">{icon}</span>}
        <h3 className="font-heading font-semibold text-lg uppercase tracking-wider text-accent">
          {title}
        </h3>
      </div>
      <div className="space-y-0">
        {items.map((item, idx) => (
          <MenuItem key={idx} {...item} />
        ))}
      </div>
      {note && (
        <p className="text-xs text-muted-foreground italic mt-4 pl-4 border-l-2 border-gold/30">
          {note}
        </p>
      )}
    </div>
  );
};

const MenuCard = ({ title, subtitle, sections, className = '' }: MenuCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={`bg-card rounded-2xl shadow-elegant overflow-hidden ${className}`}
  >
    {/* Header */}
    <div className="bg-primary text-primary-foreground p-6 text-center relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
        <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
      <div className="flex items-center justify-center gap-4 mb-2">
        <span className="w-12 h-[1px] bg-gold" />
        <span className="text-gold">✦</span>
        <span className="w-12 h-[1px] bg-gold" />
      </div>
      <h2 className="font-heading text-2xl md:text-3xl font-bold">{title}</h2>
      {subtitle && (
        <p className="text-cream-dark text-sm mt-2">{subtitle}</p>
      )}
      <div className="flex items-center justify-center gap-4 mt-2">
        <span className="w-12 h-[1px] bg-gold" />
        <span className="text-gold">✦</span>
        <span className="w-12 h-[1px] bg-gold" />
      </div>
    </div>

    {/* Content */}
    <div className="p-6 md:p-8">
      {sections.map((section, idx) => (
        <MenuSection key={idx} {...section} />
      ))}
    </div>

    {/* Footer ornament */}
    <div className="flex items-center justify-center gap-3 pb-6">
      <span className="w-16 h-[1px] bg-accent/30" />
      <span className="text-accent text-xs">✿</span>
      <span className="w-16 h-[1px] bg-accent/30" />
    </div>
  </motion.div>
);

export default MenuCard;
