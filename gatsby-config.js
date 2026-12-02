/**
 * @type {import("gatsby").GatsbyConfig}
 */
module.exports = {
  siteMetadata: {
    defaultTitle: "Programozás alapjai",
    siteUrl: "https://fjancsi.github.io",
    defaultDescription: "Programozás alapjai - A programozás alapjainak elsajátításához készült oktatóanyag.",
    menuLinks: [
      {
        name: "Home",
        link: "/",
      },
      {
        name: "Első óra",
        link: "/articles/lesson-1",
      },
      {
        name: "Második óra",
        link: "/articles/lesson-2",
      },
      {
        name: "Harmadik óra",
        link: "/articles/lesson-3",
      },
      {
        name: "Negyedik óra",
        link: "/articles/lesson-4",
      },
      {
        name: "Ötödik óra",
        link: "/articles/lesson-5",
      },
      {
        name: "Hatodik óra",
        link: "/articles/lesson-6",
      },
      {
        name: "Hetedik óra",
        link: "/articles/lesson-7",
      },
      {
        name: "Nyolcadik óra",
        link: "/articles/lesson-8",
      },
      {
        name: "Kilencedik óra",
        link: "/articles/lesson-9",
      },
      {
        name: "Tizedik óra",
        link: "/articles/lesson-10",
      },
      {
        name: "Tizenegyedik óra",
        link: "/articles/lesson-11",
      },
      {
        name: "Tizenkettedik óra",
        link: "/articles/lesson-12",
      }
    ],
  },
  plugins: [
    "gatsby-plugin-postcss",
    "gatsby-plugin-image",
    "gatsby-plugin-react-helmet",
    "gatsby-plugin-sitemap",
    {
      resolve: "gatsby-plugin-manifest",
      options: {
        icon: "src/images/icon.png",
      },
    },
    "gatsby-plugin-mdx",
    "gatsby-transformer-remark",
    "gatsby-plugin-sharp",
    "gatsby-transformer-sharp",
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "images",
        path: "./src/images/",
      },
      __key: "images",
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "pages",
        path: "./src/pages/",
      },
      __key: "pages",
    },
    {
      resolve: "gatsby-source-filesystem",
      options: {
        name: "articles",
        path: "./content/articles/",
      },
      __key: "content-articles",
    },
    {
      resolve: "gatsby-transformer-remark",
      options: {
        footnotes: true,
        gfm: true,
        plugins: [
          {
            resolve: "gatsby-remark-images",
            options: {
              maxWidth: 1080,
              quality: 100,
            },
          },
        ],
      },
    },
  ],
};
