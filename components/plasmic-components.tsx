import { registerComponent, registerGlobalContext } from "@plasmicapp/host";
import { SiteSettings } from "./SiteSettings";
import { DirtNavLink } from "./sections/DirtNavLink";
import { DirtNav } from "./sections/DirtNav";
import { HeroSection } from "./sections/HeroSection";
import { CompanyCarouselSection } from "./sections/CompanyCarouselSection";
import { BrandItem } from "./sections/BrandItem";
import { TestimonialSection } from "./sections/TestimonialSection";
import { PainPointsSection } from "./sections/PainPointsSection";
import { PainPointCheckbox } from "./sections/PainPointCheckbox";
import { PainPointSlide } from "./sections/PainPointSlide";
import { InfoSection } from "./sections/InfoSection";
import { DirtRichText } from "./sections/DirtRichText";
import { ContactFormSection } from "./sections/ContactFormSection";
import { NewsletterFormSection } from "./sections/NewsletterFormSection";
import { SignsCTASection } from "./sections/SignsCTASection";
import { SignsCTAItem } from "./sections/SignsCTAItem";
import { ThreeReasonsSection } from "./sections/ThreeReasonsSection";
import { ThreeReasonsItem } from "./sections/ThreeReasonsItem";
import { DirtFrameworkSection } from "./sections/DirtFrameworkSection";
import { DirtFrameworkBlock } from "./sections/DirtFrameworkBlock";
import { DirtProcessSection } from "./sections/DirtProcessSection";
import { DirtProcessStep } from "./sections/DirtProcessStep";
import { DirtFilesSection } from "./sections/DirtFilesSection";
import { DirtFile } from "./sections/DirtFile";
import { DirtFileSubItem } from "./sections/DirtFileSubItem";
import { ProsConsSection } from "./sections/ProsConsSection";
import { ProsConsItem } from "./sections/ProsConsItem";
import { FooterSection } from "./sections/FooterSection";
import { WhatWeBelieveSection } from "./sections/WhatWeBelieveSection";
import { WhatWeBelieveItem } from "./sections/WhatWeBelieveItem";
import { WhatWeBelieveDetail } from "./sections/WhatWeBelieveDetail";
import { SliderSection } from "./sections/SliderSection";
import { SliderStop } from "./sections/SliderStop";

// Site Settings - global context with site-wide defaults editable in Plasmic Studio
// Component props on individual sections override these. Empty strings from Studio
// are treated as "unset" — see pickSetting() in ./SiteSettings.
registerGlobalContext(SiteSettings, {
  name: "SiteSettings",
  props: {
    contactEmail: {
      type: "string",
      displayName: "Contact Destination Email",
      description: "Where SMTP contact form submissions are sent",
    },
    contactFormMode: {
      type: "choice",
      options: [
        { label: "SMTP", value: "smtp" },
        { label: "ActiveCampaign", value: "activecampaign" },
      ],
      displayName: "Contact Form Delivery",
      description: "Default delivery mode for contact forms across the site",
    },
    contactListId: {
      type: "string",
      displayName: "Contact AC List ID",
      description: "Default ActiveCampaign list for contact form submissions",
    },
    contactTags: {
      type: "string",
      displayName: "Contact AC Tags",
      description: "Comma-separated default tags for contact form submissions",
    },
    newsletterListId: {
      type: "string",
      displayName: "Newsletter AC List ID",
      description: "Default ActiveCampaign list for newsletter signups",
    },
    newsletterTags: {
      type: "string",
      displayName: "Newsletter AC Tags",
      description: "Comma-separated default tags for newsletter signups",
    },
  },
  importPath: "./components/SiteSettings",
});

// Dirt Nav Link - individual link for the navigation menu
registerComponent(DirtNavLink, {
  name: "DirtNavLink",
  props: {
    label: "string",
    href: "string",
  },
  importPath: "./components/sections/DirtNavLink",
});

// Dirt Nav - sticky navigation bar with full-screen menu
registerComponent(DirtNav, {
  name: "DirtNav",
  props: {
    logo: "imageUrl",
    actions: {
      type: "slot",
      displayName: "Actions",
    },
    menuLinks: {
      type: "slot",
      displayName: "Menu Links",
      defaultValue: [
        {
          type: "component",
          name: "DirtNavLink",
          props: { label: "Home", href: "/" },
        },
        {
          type: "component",
          name: "DirtNavLink",
          props: { label: "About", href: "/about" },
        },
        {
          type: "component",
          name: "DirtNavLink",
          props: { label: "Services", href: "/services" },
        },
        {
          type: "component",
          name: "DirtNavLink",
          props: { label: "Contact", href: "/contact" },
        },
      ],
    },
    menuImage: "imageUrl",
    menuBackground: {
      type: "choice",
      displayName: "Menu Background",
      options: ["dirt-pop", "dirt-deep", "dirt-black"],
      defaultValue: "dirt-pop",
    },
    navBackground: {
      type: "choice",
      displayName: "Nav Background",
      options: ["dirt-deep", "dirt-black", "transparent"],
      defaultValue: "dirt-deep",
    },
    stickyOnScroll: {
      type: "boolean",
      defaultValue: true,
      displayName: "Sticky on Scroll",
      description: "When enabled, the nav reappears on scroll-up. When disabled, the nav stays relative at the top only.",
    },
  },
  importPath: "./components/sections/DirtNav",
});

// Hero Section - parallax hero with multiple image layers
registerComponent(HeroSection, {
  name: "HeroSection",
  props: {
    heading: "string",
    subheading: "string",
    description: "string",
    backgroundImage: "imageUrl",
    midgroundImage: "imageUrl",
    foregroundImage: "imageUrl",
    ctaLabel: "string",
    ctaLink: "string",
  },
  importPath: "./components/sections/HeroSection",
});

// Brand Item - individual brand for the carousel
registerComponent(BrandItem, {
  name: "BrandItem",
  props: {
    title: "string",
    image: "imageUrl",
    altText: "string",
    link: "string",
    bgColour: {
      type: "choice",
      displayName: "Background Colour",
      options: [
        "dirt-deep",
        "dirt-pop",
        "dirt-green",
        "dirt-blue",
        "dirt-off-white",
        "dirt-black",
        "white",
        "black",
        "custom",
      ],
      defaultValue: "dirt-deep",
    },
    customBgColour: {
      type: "string",
      displayName: "Custom Background Colour (hex)",
      hidden: (props: any) => props.bgColour !== "custom",
    },
  },
  importPath: "./components/sections/BrandItem",
});

// Company Carousel Section - horizontal scrolling brand logos
registerComponent(CompanyCarouselSection, {
  name: "CompanyCarouselSection",
  props: {
    heading: "string",
    highlightedWord: "string",
    backgroundImage: "imageUrl",
    children: {
      type: "slot",
      defaultValue: [
        {
          type: "component",
          name: "BrandItem",
          props: { title: "Brand 1" },
        },
        {
          type: "component",
          name: "BrandItem",
          props: { title: "Brand 2" },
        },
      ],
    },
  },
  importPath: "./components/sections/CompanyCarouselSection",
});

// Testimonial Section - quote with author info
registerComponent(TestimonialSection, {
  name: "TestimonialSection",
  props: {
    backgroundColor: {
      type: "choice",
      options: ["dirt-deep", "dirt-pop", "dirt-green", "dirt-blue", "dirt-off-white", "white", "black", "custom"],
    },
    customBackgroundColor: "string",
    textColor: {
      type: "choice",
      options: ["dirt-deep", "dirt-pop", "dirt-green", "dirt-blue", "dirt-off-white", "white", "black", "custom"],
    },
    customTextColor: "string",
    logo: "imageUrl",
    companyName: {
      type: "string",
      displayName: "Company Name",
      description: "Client/company name — used as the logo's alt text for SEO & accessibility.",
    },
    body: "string",
    authorName: "string",
    authorRole: "string",
    authorPhoto: "imageUrl",
  },
  importPath: "./components/sections/TestimonialSection",
});

// Pain Point Checkbox - branded checkbox for the PainPointsSection
registerComponent(PainPointCheckbox, {
  name: "PainPointCheckbox",
  props: {
    label: "string",
  },
  importPath: "./components/sections/PainPointCheckbox",
});

// Pain Point Slide - image with caption for the PainPointsSection
registerComponent(PainPointSlide, {
  name: "PainPointSlide",
  props: {
    image: "imageUrl",
    caption: "string",
  },
  importPath: "./components/sections/PainPointSlide",
});

// Pain Points Section - interactive checklist with changing images
registerComponent(PainPointsSection, {
  name: "PainPointsSection",
  props: {
    heading: "string",
    subheading: "string",
    children: {
      type: "slot",
      displayName: "Checkboxes",
      defaultValue: [
        {
          type: "component",
          name: "PainPointCheckbox",
          props: { label: "Pain point 1" },
        },
        {
          type: "component",
          name: "PainPointCheckbox",
          props: { label: "Pain point 2" },
        },
        {
          type: "component",
          name: "PainPointCheckbox",
          props: { label: "Pain point 3" },
        },
      ],
    },
    slides: {
      type: "slot",
      displayName: "Slides",
      defaultValue: [
        {
          type: "component",
          name: "PainPointSlide",
          props: { caption: "Default" },
        },
        {
          type: "component",
          name: "PainPointSlide",
          props: { caption: "Slide 2" },
        },
      ],
    },
    paddingTop: {
      type: "number",
      displayName: "Padding Top (desktop, px)",
      defaultValueHint: 160,
    },
    paddingBottom: {
      type: "number",
      displayName: "Padding Bottom (desktop, px)",
      defaultValueHint: 160,
    },
    mobilePaddingTop: {
      type: "number",
      displayName: "Padding Top (mobile, px)",
      defaultValueHint: 64,
    },
    mobilePaddingBottom: {
      type: "number",
      displayName: "Padding Bottom (mobile, px)",
      defaultValueHint: 64,
    },
  },
  importPath: "./components/sections/PainPointsSection",
});

// Info Section - h2 heading with two columns (image and info)
registerComponent(InfoSection, {
  name: "InfoSection",
  props: {
    heading: { type: "string", displayName: "Heading Start" },
    headingHighlight: { type: "string", displayName: "Heading Highlight" },
    headingEnd: { type: "string", displayName: "Heading End" },
    subheading: "string",
    richText: {
      type: "slot",
      defaultValue: [],
    },
    image: "imageUrl",
    ctaLabel: "string",
    ctaLink: "string",
    layout: {
      type: "choice",
      options: ["imageLeft", "imageRight"],
    },
  },
  importPath: "./components/sections/InfoSection",
});

// Dirt Rich Text - paragraph with highlighted words, grungy underlines & tooltips
registerComponent(DirtRichText, {
  name: "DirtRichText",
  props: {
    text: { type: "string", displayName: "Rich Text" },
    textColour: {
      type: "choice",
      displayName: "Text Colour",
      options: [
        "dirt-black",
        "dirt-deep",
        "dirt-pop",
        "dirt-green",
        "dirt-blue",
        "dirt-off-white",
        "white",
        "black",
        "custom",
      ],
      defaultValue: "dirt-black",
    },
    customTextColour: {
      type: "string",
      displayName: "Custom Text Colour (hex)",
      hidden: (props: any) => props.textColour !== "custom",
    },
    fontSize: {
      type: "number",
      displayName: "Font Size — Base (px)",
      description: "Base font size applied at all widths. Leave empty for default (16px).",
    },
    tabletFontSize: {
      type: "number",
      displayName: "Font Size — Tablet (px)",
      description: "Overrides base from 768px up. Leave empty to keep base.",
    },
    desktopFontSize: {
      type: "number",
      displayName: "Font Size — Desktop (px)",
      description: "Overrides tablet from 1024px up. Leave empty to keep tablet/base.",
    },
  },
  importPath: "./components/sections/DirtRichText",
});

// Contact Form Section
registerComponent(ContactFormSection, {
  name: "ContactFormSection",
  props: {
    heading: "string",
    subheading: "string",
    submitButtonText: "string",
    successMessage: "string",
  },
  importPath: "./components/sections/ContactFormSection",
});

// Newsletter Form Section - email capture with ActiveCampaign integration
registerComponent(NewsletterFormSection, {
  name: "NewsletterFormSection",
  props: {
    listId: {
      type: "string",
      displayName: "ActiveCampaign List ID",
      description: "The AC list ID to subscribe contacts to",
    },
    tags: {
      type: "string",
      displayName: "ActiveCampaign Tags",
      description: "Comma-separated tag names to apply to the contact",
    },
    submitButtonLabel: {
      type: "string",
      displayName: "Submit Button Label",
      defaultValue: "Subscribe",
    },
    submitButtonBgColour: {
      type: "choice",
      displayName: "Submit Button Background",
      options: [
        "dirt-deep",
        "dirt-pop",
        "dirt-green",
        "dirt-blue",
        "dirt-off-white",
        "dirt-black",
        "white",
        "black",
        "custom",
      ],
      defaultValue: "dirt-pop",
    },
    customSubmitButtonBgColour: {
      type: "string",
      displayName: "Custom Submit Button Background (hex)",
      hidden: (props: any) => props.submitButtonBgColour !== "custom",
    },
    submitButtonTextColour: {
      type: "choice",
      displayName: "Submit Button Text Colour",
      options: [
        "dirt-deep",
        "dirt-pop",
        "dirt-green",
        "dirt-blue",
        "dirt-off-white",
        "dirt-black",
        "white",
        "black",
        "custom",
      ],
      defaultValue: "dirt-deep",
    },
    customSubmitButtonTextColour: {
      type: "string",
      displayName: "Custom Submit Button Text Colour (hex)",
      hidden: (props: any) => props.submitButtonTextColour !== "custom",
    },
    successMessage: {
      type: "string",
      displayName: "Success Message",
      defaultValue: "Thanks for subscribing!",
    },
    successMessageColour: {
      type: "choice",
      displayName: "Success Message Colour",
      options: [
        "dirt-deep",
        "dirt-pop",
        "dirt-green",
        "dirt-blue",
        "dirt-off-white",
        "dirt-black",
        "white",
        "black",
        "custom",
      ],
      defaultValue: "dirt-green",
    },
    customSuccessMessageColour: {
      type: "string",
      displayName: "Custom Success Message Colour (hex)",
      hidden: (props: any) => props.successMessageColour !== "custom",
    },
    width: {
      type: "choice",
      displayName: "Form Width",
      description: "Max width of the form. Full width by default.",
      options: [
        { label: "Full width", value: "full" },
        { label: "Large", value: "large" },
        { label: "Medium", value: "medium" },
        { label: "Small", value: "small" },
      ],
      defaultValue: "full",
    },
    position: {
      type: "choice",
      displayName: "Position",
      description:
        "Horizontal alignment of the form. Only applies when the form isn't full width.",
      options: [
        { label: "To the Left", value: "left" },
        { label: "Centered", value: "center" },
        { label: "To the Right", value: "right" },
      ],
      defaultValue: "center",
      hidden: (props: any) => props.width === "full" || !props.width,
    },
    inlineEmailButton: {
      type: "boolean",
      displayName: "Inline Email & Button",
      description:
        "Place the email field and the subscribe button on the same row.",
      defaultValue: false,
    },
    inlineGap: {
      type: "boolean",
      displayName: "Gap Between Email & Button",
      description: "Add spacing between the email field and the button.",
      defaultValue: true,
      hidden: (props: any) => !props.inlineEmailButton,
    },
  },
  importPath: "./components/sections/NewsletterFormSection",
});

// Signs CTA Item - plus icon with text
registerComponent(SignsCTAItem, {
  name: "SignsCTAItem",
  props: {
    text: "string",
  },
  importPath: "./components/sections/SignsCTAItem",
});

// Signs CTA Section - heading with plus icons and CTA
registerComponent(SignsCTASection, {
  name: "SignsCTASection",
  props: {
    headingStart: "string",
    headingHighlight: "string",
    headingEnd: "string",
    children: {
      type: "slot",
      displayName: "Items",
      defaultValue: [
        {
          type: "component",
          name: "SignsCTAItem",
          props: { text: "Sign 1" },
        },
        {
          type: "component",
          name: "SignsCTAItem",
          props: { text: "Sign 2" },
        },
        {
          type: "component",
          name: "SignsCTAItem",
          props: { text: "Sign 3" },
        },
      ],
    },
    ctaLabel: "string",
    ctaLink: "string",
  },
  importPath: "./components/sections/SignsCTASection",
});

// Three Reasons Item - numbered reason with heading and description
registerComponent(ThreeReasonsItem, {
  name: "ThreeReasonsItem",
  props: {
    heading: "string",
    description: "string",
  },
  importPath: "./components/sections/ThreeReasonsItem",
});

// Three Reasons Section - header with description and image, plus numbered reasons
registerComponent(ThreeReasonsSection, {
  name: "ThreeReasonsSection",
  props: {
    headingStart: "string",
    headingHighlight: "string",
    headingEnd: "string",
    description: "string",
    headerImage: "imageUrl",
    children: {
      type: "slot",
      displayName: "Reasons",
      defaultValue: [
        {
          type: "component",
          name: "ThreeReasonsItem",
          props: { heading: "Reason 1", description: "Description for reason 1" },
        },
        {
          type: "component",
          name: "ThreeReasonsItem",
          props: { heading: "Reason 2", description: "Description for reason 2" },
        },
        {
          type: "component",
          name: "ThreeReasonsItem",
          props: { heading: "Reason 3", description: "Description for reason 3" },
        },
      ],
    },
  },
  importPath: "./components/sections/ThreeReasonsSection",
});

// Dirt Framework Block - individual block for the framework section
registerComponent(DirtFrameworkBlock, {
  name: "DirtFrameworkBlock",
  props: {
    heading: "string",
    description: "string",
    backgroundImage: "imageUrl",
    overlayColor: {
      type: "choice",
      displayName: "Overlay Colour",
      options: ["dirt-deep", "dirt-pop", "dirt-green", "dirt-blue", "dirt-off-white", "dirt-black"],
      defaultValue: "dirt-deep",
    },
  },
  importPath: "./components/sections/DirtFrameworkBlock",
});

// Dirt Framework Section - stacked blocks that expand on scroll
registerComponent(DirtFrameworkSection, {
  name: "DirtFrameworkSection",
  props: {
    headingStart: "string",
    headingHighlight: "string",
    headingEnd: "string",
    description: "string",
    reversed: "boolean",
    children: {
      type: "slot",
      displayName: "Blocks",
      defaultValue: [
        {
          type: "component",
          name: "DirtFrameworkBlock",
          props: { heading: "Block 1" },
        },
        {
          type: "component",
          name: "DirtFrameworkBlock",
          props: { heading: "Block 2" },
        },
        {
          type: "component",
          name: "DirtFrameworkBlock",
          props: { heading: "Block 3" },
        },
      ],
    },
  },
  importPath: "./components/sections/DirtFrameworkSection",
});

// Dirt Process Step - individual step with heading, description, image and tags
registerComponent(DirtProcessStep, {
  name: "DirtProcessStep",
  props: {
    heading: "string",
    description: "string",
    image: "imageUrl",
    tags: { type: "string", displayName: "Tags (comma-separated)" },
  },
  importPath: "./components/sections/DirtProcessStep",
});

// Dirt Process Section - alternating image/info columns with tags
registerComponent(DirtProcessSection, {
  name: "DirtProcessSection",
  props: {
    headingStart: "string",
    headingHighlight: "string",
    headingEnd: "string",
    children: {
      type: "slot",
      displayName: "Steps",
      defaultValue: [
        {
          type: "component",
          name: "DirtProcessStep",
          props: { heading: "Step 1" },
        },
        {
          type: "component",
          name: "DirtProcessStep",
          props: { heading: "Step 2" },
        },
        {
          type: "component",
          name: "DirtProcessStep",
          props: { heading: "Step 3" },
        },
      ],
    },
    bottomHeading: "string",
    bottomDescription: "string",
  },
  importPath: "./components/sections/DirtProcessSection",
});

// Dirt File Sub Item - individual item inside a file accordion
registerComponent(DirtFileSubItem, {
  name: "DirtFileSubItem",
  props: {
    heading: "string",
    description: "string",
  },
  importPath: "./components/sections/DirtFileSubItem",
});

// Dirt File - individual file for the accordion
registerComponent(DirtFile, {
  name: "DirtFile",
  props: {
    heading: "string",
    tag1: "string",
    tag2: "string",
    buttonLabel: "string",
    buttonLink: "string",
    image: "imageUrl",
    mobileImage: "imageUrl",
    children: {
      type: "slot",
      displayName: "Sub Items",
      defaultValue: [
        {
          type: "component",
          name: "DirtFileSubItem",
          props: { heading: "Item 1", description: "Description for item 1" },
        },
        {
          type: "component",
          name: "DirtFileSubItem",
          props: { heading: "Item 2", description: "Description for item 2" },
        },
      ],
    },
  },
  importPath: "./components/sections/DirtFile",
});

// Dirt Files Section - accordion with changing images
registerComponent(DirtFilesSection, {
  name: "DirtFilesSection",
  props: {
    headingStart: "string",
    headingHighlight: "string",
    headingEnd: "string",
    description: "string",
    children: {
      type: "slot",
      displayName: "Files",
      defaultValue: [
        {
          type: "component",
          name: "DirtFile",
          props: { heading: "File 1" },
        },
        {
          type: "component",
          name: "DirtFile",
          props: { heading: "File 2" },
        },
        {
          type: "component",
          name: "DirtFile",
          props: { heading: "File 3" },
        },
      ],
    },
  },
  importPath: "./components/sections/DirtFilesSection",
});

// Pros Cons Item - individual item for the pros/cons columns
registerComponent(ProsConsItem, {
  name: "ProsConsItem",
  props: {
    text: "string",
  },
  importPath: "./components/sections/ProsConsItem",
});

// Pros and Cons Section - two columns with x/check icons
registerComponent(ProsConsSection, {
  name: "ProsConsSection",
  props: {
    headingStart: "string",
    headingHighlight: "string",
    headingEnd: "string",
    consHeading: "string",
    prosHeading: "string",
    cons: {
      type: "slot",
      displayName: "Cons",
      defaultValue: [
        {
          type: "component",
          name: "ProsConsItem",
          props: { text: "Con 1" },
        },
        {
          type: "component",
          name: "ProsConsItem",
          props: { text: "Con 2" },
        },
        {
          type: "component",
          name: "ProsConsItem",
          props: { text: "Con 3" },
        },
      ],
    },
    pros: {
      type: "slot",
      displayName: "Pros",
      defaultValue: [
        {
          type: "component",
          name: "ProsConsItem",
          props: { text: "Pro 1" },
        },
        {
          type: "component",
          name: "ProsConsItem",
          props: { text: "Pro 2" },
        },
        {
          type: "component",
          name: "ProsConsItem",
          props: { text: "Pro 3" },
        },
      ],
    },
    ctaLabel: { type: "string", displayName: "CTA Label" },
    ctaLink: { type: "string", displayName: "CTA Link" },
    tagline: "string",
  },
  importPath: "./components/sections/ProsConsSection",
});

// What We Believe - list item (left column)
registerComponent(WhatWeBelieveItem, {
  name: "WhatWeBelieveItem",
  props: {
    label: "string",
  },
  importPath: "./components/sections/WhatWeBelieveItem",
});

// What We Believe - detail panel (right column)
registerComponent(WhatWeBelieveDetail, {
  name: "WhatWeBelieveDetail",
  props: {
    image: { type: "imageUrl", displayName: "Background Image" },
    overlayImage: { type: "imageUrl", displayName: "Overlay Image" },
    heading: "string",
    description: "string",
  },
  importPath: "./components/sections/WhatWeBelieveDetail",
});

// What We Believe Section - interactive list with changing right column
registerComponent(WhatWeBelieveSection, {
  name: "WhatWeBelieveSection",
  props: {
    heading: "string",
    children: {
      type: "slot",
      displayName: "List Items",
      defaultValue: [
        {
          type: "component",
          name: "WhatWeBelieveItem",
          props: { label: "Belief 1" },
        },
        {
          type: "component",
          name: "WhatWeBelieveItem",
          props: { label: "Belief 2" },
        },
        {
          type: "component",
          name: "WhatWeBelieveItem",
          props: { label: "Belief 3" },
        },
      ],
    },
    details: {
      type: "slot",
      displayName: "Detail Panels",
      defaultValue: [
        {
          type: "component",
          name: "WhatWeBelieveDetail",
          props: { heading: "Detail 1", description: "Description for belief 1" },
        },
        {
          type: "component",
          name: "WhatWeBelieveDetail",
          props: { heading: "Detail 2", description: "Description for belief 2" },
        },
        {
          type: "component",
          name: "WhatWeBelieveDetail",
          props: { heading: "Detail 3", description: "Description for belief 3" },
        },
      ],
    },
  },
  importPath: "./components/sections/WhatWeBelieveSection",
});

// Footer Section - hero form with footer columns
// Props left blank in Plasmic use defaults from config/section-defaults.ts
registerComponent(FooterSection, {
  name: "FooterSection",
  props: {
    // Visibility
    showHeroForm: {
      type: "boolean",
      defaultValue: true,
      displayName: "Show Heading & Form",
      description: "Toggle the hero heading and contact form. Disable for pages that only need the footer columns.",
    },
    // Hero area
    backgroundImage: { type: "imageUrl", displayName: "Background Image (Desktop)" },
    mobileBackgroundImage: { type: "imageUrl", displayName: "Background Image (Mobile)" },
    midgroundImage: { type: "imageUrl", displayName: "Midground Image (Desktop)" },
    backgroundColor: "string",
    heading1: { type: "string", hidden: (props: any) => !props.showHeroForm },
    heading1Uppercase: {
      type: "boolean",
      defaultValue: false,
      displayName: "Heading 1 Uppercase",
      description: "Toggle uppercase for heading 1 (also adjusts max-width)",
      hidden: (props: any) => !props.showHeroForm
    },
    heading2: { type: "string", hidden: (props: any) => !props.showHeroForm },
    useMainHeading: {
      type: "boolean",
      defaultValue: false,
      displayName: "Use as Main Page Heading (H1)",
      description: "Off: Heading 1 renders as H2 and Heading 2 as H3 (for pages with an H1 elsewhere). On: Heading 1 becomes H1 and Heading 2 becomes H2. Visual styling is unchanged.",
      hidden: (props: any) => !props.showHeroForm,
    },
    description: { type: "string", hidden: (props: any) => !props.showHeroForm },
    // Form settings
    submitButtonText: { type: "string", hidden: (props: any) => !props.showHeroForm },
    recipientEmail: { type: "string", hidden: (props: any) => !props.showHeroForm },
    contactFormMode: {
      type: "choice",
      options: [
        { label: "SMTP", value: "smtp" },
        { label: "ActiveCampaign", value: "activecampaign" },
      ],
      defaultValue: "smtp",
      displayName: "Contact Form Delivery",
      description: "Send via SMTP email or add to ActiveCampaign",
      hidden: (props: any) => !props.showHeroForm,
    },
    contactListId: {
      type: "string",
      displayName: "Contact AC List ID",
      description: "ActiveCampaign list ID for contact form submissions",
      hidden: (props: any) => !props.showHeroForm || props.contactFormMode !== "activecampaign",
    },
    contactTags: {
      type: "string",
      displayName: "Contact AC Tags",
      description: "Comma-separated tag names for contact form submissions",
      hidden: (props: any) => !props.showHeroForm || props.contactFormMode !== "activecampaign",
    },
    // Footer columns
    footerLogo: "imageUrl",
    footerDescription: "string",
    // Newsletter column
    newsletterHeading: "string",
    newsletterChildren: { type: "slot", displayName: "Newsletter Content" },
    newsletterDescription: "string",
    newsletterListId: {
      type: "string",
      displayName: "Newsletter AC List ID",
      description: "ActiveCampaign list ID for the footer newsletter form",
    },
    newsletterTags: {
      type: "string",
      displayName: "Newsletter AC Tags",
      description: "Comma-separated tag names for the footer newsletter form",
    },
    // Contact column
    contactHeading: "string",
    contactDescription: "string",
    // Links column
    linksHeading: "string",
    link1Text: "string",
    link1Url: "string",
    link2Text: "string",
    link2Url: "string",
    link3Text: "string",
    link3Url: "string",
    link4Text: "string",
    link4Url: "string",
    link5Text: "string",
    link5Url: "string",
    // Bottom bar
    separatorImage: "imageUrl",
    copyrightText: "string",
    bottomRightText: "string",
    bottomRightLink: "string",
  },
  importPath: "./components/sections/FooterSection",
});

// Slider Stop - individual stop for the slider
registerComponent(SliderStop, {
  name: "SliderStop",
  props: {
    label: "string",
    text: "string",
    image: "imageUrl",
    children: {
      type: "slot",
      displayName: "Content (optional — overrides Text)",
    },
  },
  importPath: "./components/sections/SliderStop",
});

// Slider Section - interactive slider with changing content
registerComponent(SliderSection, {
  name: "SliderSection",
  props: {
    headingStart: "string",
    headingMiddle: "string",
    headingEnd: "string",
    backgroundImage: "imageUrl",
    defaultStop: {
      type: "number",
      displayName: "Default active stop (on load)",
      description: "Which stop (1-based) is active when the page first loads.",
      defaultValueHint: 1,
      min: 1,
    },
    editorActiveStop: {
      type: "number",
      displayName: "Editor: show this stop",
      description:
        "Editor only — set to a stop number (1-based) to display and edit that stop here in Plasmic. Has no effect on the live site; the slider stays interactive there.",
      min: 1,
    },
    children: {
      type: "slot",
      displayName: "Stops",
      defaultValue: [
        {
          type: "component",
          name: "SliderStop",
          props: {
            label: "BORING AF",
            text: '"Leverage AI-powered proposal intelligence to streamline pursuit workflows, optimise content management and accelerate business growth."',
          },
        },
        {
          type: "component",
          name: "SliderStop",
          props: {
            label: "WELL, THAT'S A START",
            text: '"AI-powered proposal software that helps architecture and engineering firms create proposals faster."',
          },
        },
        {
          type: "component",
          name: "SliderStop",
          props: {
            label: "GETTING WARMER",
            text: '"Help AEC marketing teams write proposals faster using existing project experience, staff CVs and past submissions."',
          },
        },
        {
          type: "component",
          name: "SliderStop",
          props: {
            label: "YOU'VE GOT MY ATTENTION",
            text: '"Find the right project examples, staff CVs and proposal content without digging through old files."',
          },
        },
        {
          type: "component",
          name: "SliderStop",
          props: {
            label: "WELL, WHY DIDN'T YOU SAY SO?",
            text: '"Build proposals faster using your best project experience, staff CVs and past submissions."',
          },
        },
        {
          type: "component",
          name: "SliderStop",
          props: {
            label: "NOW WE'VE STRUCK DIRT",
            text: '"Turn past projects into winning proposals in minutes."',
          },
        },
      ],
    },
  },
  importPath: "./components/sections/SliderSection",
});
