/* CIIA team - built-in fallback list.
   The live list is edited in the admin panel (Team) and stored in Supabase
   (site_content, key "team"). These SAMPLE profiles are shown only when
   Supabase isn't configured yet, and are used to pre-fill the admin panel.
   id: lowercase letters, digits and hyphens only. It is part of each
   person's QR link, so never change it once a nametag has been printed. */
window.CIIA_TEAM_DEFAULT = [
  {
    id: "sample-director-a1b2",
    name: "Sample Team Member",
    role: "Managing Director",
    department: "Leadership",
    staffId: "CIIA-001",
    email: "",
    phone: "",
    photo: "",
    bio: "This is a sample profile. Replace it from Admin > Team with your real team member details.",
    active: true,
    demo: true,
  },
  {
    id: "sample-advisor-c3d4",
    name: "Sample Team Member",
    role: "Insurance Advisor",
    department: "Advisory",
    staffId: "CIIA-002",
    email: "",
    phone: "",
    photo: "",
    bio: "Sample profile. Add a short bio covering experience, specialities and the products this person handles.",
    active: true,
    demo: true,
  },
  {
    id: "sample-claims-e5f6",
    name: "Sample Team Member",
    role: "Claims Officer",
    department: "Claims",
    staffId: "CIIA-003",
    email: "",
    phone: "",
    photo: "",
    bio: "Sample profile. Staff IDs, emails and phone numbers shown here are public, so only add what you are happy to publish.",
    active: true,
    demo: true,
  },
];
