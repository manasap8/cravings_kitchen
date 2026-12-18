import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Home } from 'lucide-react';

export interface BreadcrumbItem {
  label: string;
  to?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  showBack?: boolean;
  backFallback?: string;
}

/**
 * Reusable Breadcrumb trail + Big Back Button bar rendered on every page.
 */
export const Breadcrumb: React.FC<BreadcrumbProps> = ({
  items,
  showBack = true,
  backFallback = '/',
}) => {
  const navigate = useNavigate();

  const handleBack = () => {
    if (window.history.length > 1) {
      navigate(-1);
    } else {
      navigate(backFallback);
    }
  };

  return (
    <div className="bg-white/80 border-b border-slate-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Big Back Button */}
        {showBack && (
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#FFC300] hover:bg-[#F59E0B] text-slate-900 font-display font-semibold text-sm sm:text-base shadow-sm transition-transform duration-150 hover:-translate-x-0.5 active:scale-95 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-900"
          >
            <ArrowLeft className="w-4 h-4 stroke-[2.5]" />
            <span>Back</span>
          </button>
        )}

        {/* Clean Unboxed Breadcrumb Trail */}
        <nav aria-label="Breadcrumb" className="flex items-center flex-wrap gap-1.5 text-sm">
          {items.map((crumb, index) => {
            const isLast = index === items.length - 1;
            const isFirst = index === 0;
            return (
              <React.Fragment key={`${crumb.label}-${index}`}>
                {index > 0 && (
                  <ChevronRight className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                )}
                {crumb.to && !isLast ? (
                  <Link
                    to={crumb.to}
                    className="inline-flex items-center gap-1 text-slate-600 hover:text-[#FF4D4D] font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:underline"
                  >
                    {isFirst && <Home className="w-3.5 h-3.5" aria-hidden="true" />}
                    <span>{crumb.label}</span>
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? 'page' : undefined}
                    className={`inline-flex items-center gap-1 whitespace-nowrap ${
                      isLast ? 'text-slate-900 font-semibold' : 'text-slate-600 font-medium'
                    }`}
                  >
                    {isFirst && <Home className="w-3.5 h-3.5 text-[#FF4D4D]" aria-hidden="true" />}
                    <span>{crumb.label}</span>
                  </span>
                )}
              </React.Fragment>
            );
          })}
        </nav>
      </div>
    </div>
  );
};
