// Shared form field components for consistent styling
import { ReactNode } from "react";

interface FieldProps {
  label: string;
  required?: boolean;
  children: ReactNode;
  hint?: string;
}

export function Field({ label, required, children, hint }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-midnight_text dark:text-white">
        {label} {required && <span className="text-error">*</span>}
      </label>
      {children}
      {hint && <p className="text-xs text-muted dark:text-white/40">{hint}</p>}
    </div>
  );
}

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {}
export function Input(props: InputProps) {
  return (
    <input
      {...props}
      className={`w-full px-4 py-3 rounded-lg border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white text-sm focus:outline-none focus:border-primary dark:focus:border-primary transition-colors placeholder:text-muted dark:placeholder:text-white/30 ${props.className ?? ""}`}
    />
  );
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {}
export function Textarea(props: TextareaProps) {
  return (
    <textarea
      {...props}
      rows={props.rows ?? 3}
      className={`w-full px-4 py-3 rounded-lg border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white text-sm focus:outline-none focus:border-primary dark:focus:border-primary transition-colors placeholder:text-muted dark:placeholder:text-white/30 resize-none ${props.className ?? ""}`}
    />
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: ReactNode;
}
export function Select({ children, ...props }: SelectProps) {
  return (
    <select
      {...props}
      className={`w-full px-4 py-3 rounded-lg border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white text-sm focus:outline-none focus:border-primary dark:focus:border-primary transition-colors ${props.className ?? ""}`}
    >
      {children}
    </select>
  );
}

interface NavButtonsProps {
  onBack?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  isLastStep?: boolean;
  isSubmitting?: boolean;
}
export function NavButtons({ onBack, onNext, nextLabel = "Lanjutkan →", isSubmitting }: NavButtonsProps) {
  return (
    <div className="flex justify-between items-center mt-8 pt-6 border-t border-border dark:border-dark_border">
      {onBack ? (
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 rounded-lg border border-border dark:border-dark_border text-midnight_text dark:text-white text-sm font-medium hover:bg-grey dark:hover:bg-dark transition-colors"
        >
          ← Kembali
        </button>
      ) : <div />}
      {onNext && (
        <button
          type="button"
          onClick={onNext}
          disabled={isSubmitting}
          className="px-7 py-3 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-darkprimary transition-colors disabled:opacity-60 disabled:cursor-not-allowed"
        >
          {isSubmitting ? "Memproses..." : nextLabel}
        </button>
      )}
    </div>
  );
}
