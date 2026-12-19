export interface NavItem {
  labelKey: string;
  route: string;
  children?: NavItem[];
  underConstruction?: boolean;
}

/**
 * Main navigation structure
 * labelKey references translation keys in nav.*
 */
export const mainNavigation: NavItem[] = [
  {
    labelKey: "tours",
    route: "bambooBikeTours",
  },
  {
    labelKey: "bicycles",
    route: "bicycles",
  },
  {
    labelKey: "workshop",
    route: "workshop",
    children: [
      { labelKey: "workshopSelfBuild", route: "selfBuildWorkshop" },
      { labelKey: "workshopCustom", route: "customBikes" },
      { labelKey: "workshopCarbon", route: "carbonRepair" },
    ],
  },
  {
    labelKey: "about",
    route: "about",
    children: [
      // { labelKey: "aboutStory", route: "ourStory" },
      { labelKey: "aboutPhilosophy", route: "philosophy" },
      { labelKey: "aboutBamboo", route: "bambooMaterials" },
      { labelKey: "aboutFaq", route: "faq" },
    ],
  },
  {
    labelKey: "contact",
    route: "contact",
  },
];
