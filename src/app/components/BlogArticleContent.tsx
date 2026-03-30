// Component for rendering rich blog content with images
export function BlogArticleContent({ content }: { content: string }) {
  return (
    <div 
      className="blog-article-content"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
}
