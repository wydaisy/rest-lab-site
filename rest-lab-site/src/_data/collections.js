module.exports = {
  eleventyComputed: {
    tags: (data) => {
      if (data.page && data.page.inputPath.includes('/people/')) return ['people'];
      if (data.page && data.page.inputPath.includes('/projects/')) return ['projects'];
      if (data.page && data.page.inputPath.includes('/publications/')) return ['publications'];
      if (data.page && data.page.inputPath.includes('/news/')) return ['news'];
      return data.tags;
    }
  }
}
