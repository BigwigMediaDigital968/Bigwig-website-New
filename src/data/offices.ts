export type Office = {
  city: string;
  label: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  mapUrl: string;
};

export const headOffice: Office & { mapEmbed: string } = {
  city: "Delhi",
  label: "Head office",
  address: "Plot # 2, Sanjay Nagar, Gulabi Bagh, Delhi 110007, India",
  phoneDisplay: "+91 7827977879",
  phoneHref: "tel:+917827977879",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Bigwig+Media+Digital+Gulabi+Bagh+Delhi",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3327.322121979646!2d77.19070767529064!3d28.673932275642237!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d03586419b693%3A0x627bb399c7e86209!2sBigwig%20Media%20Digital%20-%20Digital%20Marketing%20Company!5e1!3m2!1sen!2in!4v1763114888587!5m2!1sen!2in",
};

// TODO: DUMMY address for Dubai ("Sample Tower"). Replace them with the real street addresses, and
// the directions links with each office's Google Maps listing, before this goes live.
export const branches: Office[] = [
  // {
  //   city: "Bhopal",
  //   label: "Branch",
  //   address: "Plot Number 2, near Hanuman Mandir, Idgah Hills, Bhopal, Madhya Pradesh 462001",
  //   phoneDisplay: "+91 7827977879",
  //   phoneHref: "tel:+917827977879",
  //   mapUrl:
  //     "https://www.google.com/maps/place/Bigwig+Digital/data=!4m2!3m1!1s0x0:0x39395dc0edfc0c60?sa=X&ved=1t:2428&hl=en-GB&ictx=111",
  // },
  {
    city: "Dehradun",
    label: "Branch",
    address: "Bellonwala, Dunga Road, Dehradun, Uttarakhand 248007",
    phoneDisplay: "+91 7827977879",
    phoneHref: "tel:+917827977879",
    mapUrl:
      "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3440.982130286871!2d77.93539047556767!3d30.40824887474252!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMzDCsDI0JzI5LjciTiA3N8KwNTYnMTYuNyJF!5e0!3m2!1sen!2sin!4v1796034131755!5m2!1sen!2sin",
  },
  {
    city: "Goa",
    label: "Branch",
    address: "SF-15, Prabhu Chambers, Mapusa, Goa 403507",
    phoneDisplay: "+91 7827977879",
    phoneHref: "tel:+917827977879",
    mapUrl:
      "https://www.google.com/maps/place/Bigwig+Digital/data=!4m2!3m1!1s0x0:0xa54bc66585ac168e?sa=X&ved=1t:2428&hl=en-GB&ictx=111",
  },
  {
    city: "Dubai",
    label: "UAE branch",
    address: "Business Bay XL Tower Floor 17 office 1703 - Dubai - United Arab Emirates",
    phoneDisplay: "+971 58 848 6324",
    phoneHref: "tel:+971588486324",
    mapUrl: "https://www.google.com/maps/search/?api=1&query=Bigwig+Media+Digital+Business+Bay+Dubai",
  },
];
