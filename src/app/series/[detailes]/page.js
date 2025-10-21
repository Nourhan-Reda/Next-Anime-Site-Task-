import Image from "next/image";

async function getSeriesDetails(id) {
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}`, {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch series details");
  }

  return res.json();
}

export default async function SeriesDetailPage({ params }) {
  // 👇 must use "detailes" because folder name is [detailes]
  const { detailes } = params;

  const anime = await getSeriesDetails(detailes);
  const details = anime.data;

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">{details.title}</h1>
      <Image
        src={details.images.jpg.image_url}
        alt={details.title}
        width={300}
        height={420}
        className="rounded mb-4"
      />
      <p><strong>Episodes:</strong> {details.episodes || "N/A"}</p>
      <p><strong>Status:</strong> {details.status}</p>
      <p><strong>Score:</strong> {details.score}</p>
      <p className="mt-4">{details.synopsis}</p>
    </div>
  );
}
