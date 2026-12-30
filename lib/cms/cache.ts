export const CMS_CACHE_TAG = "cms";
export const CMS_REVALIDATE_SECONDS = 3600;

export function cmsCacheOptions(...collectionTags: string[]) {
  return {
    tags: [CMS_CACHE_TAG, ...collectionTags],
    revalidate: CMS_REVALIDATE_SECONDS,
  };
}
