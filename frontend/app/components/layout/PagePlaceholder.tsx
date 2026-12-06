import PageContainer from "@/app/components/layout/PageContainer";
import PageHeader from "@/app/components/layout/PageHeader";

type PagePlaceholderProps = {
  title: string;
  description: string;
};

export default function PagePlaceholder({
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <PageContainer>
      <PageHeader title={title} description={description} />
      <div className="rounded-xl border border-dashed border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 p-10 text-center shadow-sm">
        <p className="text-sm text-slate-500 dark:text-slate-400">Раздел в разработке</p>
      </div>
    </PageContainer>
  );
}
