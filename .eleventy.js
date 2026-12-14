

const {DateTime} = require("luxon")

module.exports = function(eleventyConfig) {
   eleventyConfig.addPassthroughCopy('./src/style.css');
   eleventyConfig.addPassthroughCopy('./src/bootstrap.min.css');
   eleventyConfig.addPassthroughCopy('./src/robots.txt');
   eleventyConfig.addPassthroughCopy('./src/images');
  
  
  
  
   eleventyConfig.addFilter("postdate",(dateObj)=>{
    return DateTime.fromJSDate(dateObj).toLocaleString(DateTime.DATE_MED)
   
   
   })
  eleventyConfig.addFilter("excerpt", (value, limit = 145) => {
    const text = String(value || "").replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
    if (text.length <= limit) return text;
    const excerpt = text.slice(0, limit + 1);
    const wordBoundary = excerpt.lastIndexOf(" ");
    return `${excerpt.slice(0, wordBoundary > 0 ? wordBoundary : limit).trimEnd()}…`;
  });
  return {
   
    dir: {
      input: "src",
      includes: "_includes",
      output: "public"
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
    dataTemplateEngine: "njk",
  };
};
