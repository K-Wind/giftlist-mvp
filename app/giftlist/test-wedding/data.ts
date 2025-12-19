export interface Gift {
  id: string;
  title: string;
  description: string;
  price?: number;
  url?: string;
  imageUrl?: string;
  claimed: boolean;
  claimedBy?: string;
  claimedAt?: string;
}

export interface GiftList {
  id: string;
  title: string;
  description: string;
  eventDate?: string;
  hosts: string[];
  gifts: Gift[];
}

export const testWeddingGiftList: GiftList = {
  id: "test-wedding",
  title: "Sarah & John's Wedding",
  description: "Help us celebrate our special day! Choose a gift to contribute.",
  eventDate: "2025-06-15",
  hosts: ["Sarah Johnson", "John Smith"],
  gifts: [
    {
      id: "gift-1",
      title: "Kitchen Stand Mixer",
      description: "Professional 5-quart stand mixer with multiple attachments",
      price: 299,
      url: "https://example.com/mixer",
      imageUrl: "https://images.unsplash.com/photo-1578643463396-0997cb5328c1?w=400&h=300&fit=crop",
      claimed: false,
    },
    {
      id: "gift-2",
      title: "Cast Iron Cookware Set",
      description: "5-piece pre-seasoned cast iron cooking set",
      price: 149,
      url: "https://example.com/cookware",
      imageUrl: "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=400&h=300&fit=crop",
      claimed: false,
    },
    {
      id: "gift-3",
      title: "Honeymoon Fund",
      description: "Contribute to our dream honeymoon in Italy",
      price: 100,
      claimed: false,
    },
    {
      id: "gift-4",
      title: "Premium Bed Sheet Set",
      description: "Luxury Egyptian cotton sheets, King size",
      price: 179,
      url: "https://example.com/sheets",
      imageUrl: "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&h=300&fit=crop",
      claimed: false,
    },
    {
      id: "gift-5",
      title: "Coffee Maker & Grinder",
      description: "Programmable coffee maker with burr grinder",
      price: 189,
      url: "https://example.com/coffee",
      imageUrl: "https://images.unsplash.com/photo-1517668808822-9ebb02f2a0e6?w=400&h=300&fit=crop",
      claimed: false,
    },
    {
      id: "gift-6",
      title: "Outdoor Grill",
      description: "Gas grill with side burner and storage",
      price: 399,
      url: "https://example.com/grill",
      imageUrl: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop",
      claimed: false,
    },
    {
      id: "gift-7",
      title: "Wine Decanter Set",
      description: "Crystal wine decanter with 6 glasses",
      price: 89,
      url: "https://example.com/wine",
      imageUrl: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=400&h=300&fit=crop",
      claimed: false,
    },
    {
      id: "gift-8",
      title: "Smart Home Hub",
      description: "Voice-controlled smart home assistant",
      price: 129,
      url: "https://example.com/smarthome",
      claimed: false,
    },
  ],
};
