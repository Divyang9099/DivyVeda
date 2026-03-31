export default function BlogPostPage({ params }: { params: { slug: string } }) {
  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold">Blog Post: {params.slug}</h1>
      <p>Content for {params.slug} goes here.</p>
    </div>
  );
}