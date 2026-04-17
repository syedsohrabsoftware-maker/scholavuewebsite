// Yahan hum state-wise districts rakh rahe hain taaki manage karna aasan ho.
// (Maine major states aur districts daal diye hain, aap isme baaki bhi add kar sakte hain)

export const indiaLocations = {
  maharashtra: ["mumbai", "pune", "nagpur", "nashik", "aurangabad", "thane"],
  haryana: ["gurugram", "faridabad", "panipat", "karnal", "rohtak", "hisar", "ambala"],
  delhi: ["new-delhi", "south-delhi", "dwarka", "rohini", "vasant-kunj"],
  uttar_pradesh: ["noida", "ghaziabad", "lucknow", "kanpur", "agra", "meerut", "varanasi", "prayagraj"],
  karnataka: ["bangalore", "mysore", "mangalore", "hubli", "belgaum"],
  telangana: ["hyderabad", "warangal", "nizamabad", "karimnagar"],
  tamil_nadu: ["chennai", "coimbatore", "madurai", "salem", "tiruchirappalli"],
  gujarat: ["ahmedabad", "surat", "vadodara", "rajkot", "gandhinagar"],
  rajasthan: ["jaipur", "jodhpur", "udaipur", "kota", "ajmer", "bikaner"],
  west_bengal: ["kolkata", "howrah", "darjeeling", "siliguri", "asansol"],
  madhya_pradesh: ["indore", "bhopal", "jabalpur", "gwalior", "ujjain"],
  punjab: ["ludhiana", "amritsar", "jalandhar", "patiala", "mohali"],
  bihar: ["patna", "gaya", "bhagalpur", "muzaffarpur"],
  kerala: ["kochi", "thiruvananthapuram", "kozhikode", "thrissur"],
  // Aap bache hue sabhi 700+ districts yahan list kar sakte hain
};

// Yeh function saare districts ko ek single array (list) mein convert kar dega
// Output: ["mumbai", "pune", "nagpur", "gurugram", "faridabad", ...]
export const getAllDistricts = (): string[] => {
  return Object.values(indiaLocations).flat();
};