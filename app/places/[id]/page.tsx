import PlaceDetails from "@/app/ui/place-details";

export default async function PlaceDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  return (
    <main className="mt-24 flex w-full max-w-3xl flex-col items-center gap-8">
      <PlaceDetails id={id} />
    </main>
  );
}
