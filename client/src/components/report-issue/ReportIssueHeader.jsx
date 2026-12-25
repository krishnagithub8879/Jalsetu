// Purpose: Renders the heading and explanation for the report form.
export default function ReportIssueHeader() {
  return (
    <div>
      <h1 className="text-2xl font-extrabold tracking-tight text-[#123B65]">
        Report a Water Issue
      </h1>
      <p className="mt-1 text-sm text-slate-600">
        Help local authorities identify and resolve water supply, leakage, or
        contamination problems in your neighbourhood.
      </p>
    </div>
  );
}
