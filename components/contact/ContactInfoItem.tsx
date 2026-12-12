import React from 'react';

interface ContactInfoItemProps {
  icon: React.ReactNode;
  title: string;
  line1: string;
  line2?: string;
  href1?: string;
  href2?: string;
}

const ContactInfoItem: React.FC<ContactInfoItemProps> = ({
  icon,
  title,
  line1,
  line2,
  href1,
  href2,
}) => (
  <div className="flex items-start gap-4 py-4 first:pt-0 last:pb-0">
    <div className="h-10 w-10 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
      {icon}
    </div>
    <div className="space-y-0.5 min-w-0">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">{title}</h3>
      {href1 ? (
        <a
          href={href1}
          className="block text-base font-semibold text-slate-900 hover:text-indigo-600 transition-colors break-words"
        >
          {line1}
        </a>
      ) : (
        <p className="text-base font-semibold text-slate-900 break-words">{line1}</p>
      )}
      {line2 && (
        href2 ? (
          <a
            href={href2}
            className="block text-sm text-slate-600 hover:text-indigo-600 transition-colors break-words"
          >
            {line2}
          </a>
        ) : (
          <p className="text-sm text-slate-600 break-words">{line2}</p>
        )
      )}
    </div>
  </div>
);

export default ContactInfoItem;