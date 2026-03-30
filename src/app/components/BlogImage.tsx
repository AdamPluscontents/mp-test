import { ImageWithFallback } from './figma/ImageWithFallback';

// Import all blog images
import blogImage1 from 'figma:asset/c6bfb25fb78fb5edc572f32f9bbcd1e97cab77df.png';
import blogImage2 from 'figma:asset/3bb3c84cce69c02f68d809487ad6f5705f4e54dd.png';
import blogImage3 from 'figma:asset/fd53bbb25493844ec5a61542fe9bd7434e35bd81.png';
import blogImage4 from 'figma:asset/d8bc2df2ea356c1f31b247bd19b2cda389278ea1.png';
import blogImage5 from 'figma:asset/3933d08368141b3ed4ac6a21c80e594450069f54.png';
import blogImage6 from 'figma:asset/a3f1958933be02942746a356711c4a6b1358c97a.png';
import blogImage7 from 'figma:asset/da9707b3db2b014631a086ce7d7837c610f794a0.png';
import blogImage8 from 'figma:asset/12a6b0713f9ee84540bfa1a41c2e1dd154dc1b7c.png';

// Map of image IDs to imported images
const imageMap: Record<string, string> = {
  'c6bfb25fb78fb5edc572f32f9bbcd1e97cab77df': blogImage1,
  '3bb3c84cce69c02f68d809487ad6f5705f4e54dd': blogImage2,
  'fd53bbb25493844ec5a61542fe9bd7434e35bd81': blogImage3,
  'd8bc2df2ea356c1f31b247bd19b2cda389278ea1': blogImage4,
  '3933d08368141b3ed4ac6a21c80e594450069f54': blogImage5,
  'a3f1958933be02942746a356711c4a6b1358c97a': blogImage6,
  'da9707b3db2b014631a086ce7d7837c610f794a0': blogImage7,
  '12a6b0713f9ee84540bfa1a41c2e1dd154dc1b7c': blogImage8,
};

interface BlogImageProps {
  src: string; // Can be figma:asset/xxx.png string
  alt: string;
  className?: string;
}

export function BlogImage({ src, alt, className }: BlogImageProps) {
  // Extract image ID from figma:asset string
  const getFigmaAssetSrc = (srcString: string): string => {
    if (srcString.startsWith('figma:asset/')) {
      const imageId = srcString.replace('figma:asset/', '').replace('.png', '');
      return imageMap[imageId] || srcString;
    }
    return srcString;
  };

  const resolvedSrc = getFigmaAssetSrc(src);

  return <ImageWithFallback src={resolvedSrc} alt={alt} className={className} />;
}
