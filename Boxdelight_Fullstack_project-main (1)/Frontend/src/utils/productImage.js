const assetImages = import.meta.glob("../assets/*", {
  eager: true,
  query: "?url",
  import: "default"
});

export const resolveProductImage = (image, fallback = "") => {
  if (!image) {
    return fallback;
  }

  if (
    image.startsWith("data:") ||
    image.startsWith("blob:") ||
    image.startsWith("http://") ||
    image.startsWith("https://") ||
    image.startsWith("/assets/")
  ) {
    return image;
  }

  const fileName = image.split(/[\\/]/).pop();
  const match = Object.entries(assetImages).find(([path]) =>
    path.toLowerCase().endsWith(`/${fileName}`.toLowerCase())
  );

  return match?.[1] || fallback;
};
