// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: '接口文档',
  tagline: 'Dinosaurs are cool',
  favicon: 'img/favicon.ico',

  // Set the production url of your site here
  url: 'https://your-docusaurus-site.example.com',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'facebook', // Usually your GitHub org/user name.
  projectName: 'docusaurus', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'warn',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: {
          showReadingTime: true,
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/docusaurus-social-card.jpg',
      navbar: {
        title: '接口文档',
        logo: {
          alt: '接口文档',
          src: 'img/logo.svg',
        },
        items: [
          {
          type: "docsVersionDropdown",
          position: "left",
          },
          {
            to: "docs/category/appendix",
            activeBasePath: "docs",
            label: "文档",
            position: "left",
          },
          {
            to: "docs/global/app",
            activeBasePath: "docs/global",
            label: "静态类",
            position: "left",
          },
          {
            to: "docs/settings/appsettings",
            activeBasePath: "docs/settings",
            label: "配置",
            position: "left",
          },
          {
            label: "更新日志",
            position: "left",
            items: [
              {
                label: "📝 查看日志（v4.9.1.7）",
                href: "/docs/upgrade",
              },
              {
                label: "🚀 路线图",
                href: "/docs/target",
              },
            ],
          },
          {
            label: "API",
            position: "left",
            href: "http://furion.baiqian.ltd/api/api",
          },
          {
            to: "docs/net6-to-net7",
            activeBasePath: "docs/net6-to-net7",
            label: ".NET7🚀",
            position: "left",
          },
          {
            label: "仓库",
            position: "right",
            items: [
              {
                label: "Gitee（主库）",
                href: "https://gitee.com/dotnetchina/Furion",
              },
              {
                label: "GitHub",
                href: "https://github.com/MonkSoul/Furion",
              },
              {
                label: "NuGet",
                href: "https://www.nuget.org/profiles/monk.soul",
              },
            ],
          },
          {
            label: "社区",
            position: "right",
            href: "https://gitee.com/dotnetchina",
          },
        ],
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: "文档",
            items: [
              {
                label: "入门",
                to: "docs/category/getstart",
              },
              {
                label: "手册",
                to: "docs/category/appendix",
              },
            ],
          },
          {
            title: "社区",
            items: [
              {
                label: "讨论",
                href: "https://gitee.com/dotnetchina/Furion/issues",
              },
              {
                label: "看板",
                href: "https://gitee.com/dotnetchina/Furion/board",
              },
            ],
          },
          {
            title: "更多",
            items: [
              {
                label: "博客",
                to: "blog",
              },
              {
                label: "仓库",
                href: "https://gitee.com/dotnetchina/Furion",
              },
            ],
          },          
        ],
        copyright: `Copyright © ${new Date().getFullYear()} My Project, Inc. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
      },
    }),
};

export default config;
