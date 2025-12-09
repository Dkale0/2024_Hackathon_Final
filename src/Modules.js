export const loadModules = async () => {
  const modules = [];

  // Loop through module IDs (update range as per your module count)
  for (let i = 1; i <= 12; i++) {
    try {
      const response = await fetch(`/resources/module${i}.json`);
      if (!response.ok) throw new Error(`Failed to load module ${i}`);
      const moduleData = await response.json();
      modules.push(moduleData);
    } catch (error) {
      console.error(`Error loading module ${i}:`, error);
    }
  }

  return modules;
};
