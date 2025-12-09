import { useState, useEffect } from 'react';

export const useModules = () => {
  const [modules, setModules] = useState([]);
  const [selectedModule, setSelectedModule] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Favorites');
  const [selectedComponent, setSelectedComponent] = useState('ContentSection');

  useEffect(() => {
    const fetchModules = async () => {
      const fetchedModules = [];

      let moduleIndex = 1;
      let moduleExists = true;

      while (moduleExists) {
        try {
          const response = await fetch(`/resources/modules/module${moduleIndex}.json`);
          if (response.ok) {
            const data = await response.json();
            fetchedModules.push(data);
            moduleIndex++;
          } else {
            moduleExists = false;
          }
        } catch (error) {
          console.error("Error loading module:", error);
          moduleExists = false;
        }
      }

      setModules(fetchedModules);
    };

    fetchModules();
  }, []);

  const toggleFavorite = (id) => {
    setModules((prevModules) => {
      const updatedModules = prevModules.map((module) =>
        module.id === id ? { ...module, isFavorite: !module.isFavorite } : module
      );
      if (selectedModule && selectedModule.id === id) {
        setSelectedModule(updatedModules.find(module => module.id === id));
      }
      return updatedModules;
    });
  };

  const startModule = (moduleId) => {
    const module = modules.find(mod => mod.id === moduleId);
    if (module) {
      setSelectedModule(module);
      setSelectedComponent("ADOModule");
    }
  };

  const handleBack = () => {
    setSelectedModule(null);
    setSelectedComponent("ContentSection");
  };

  return {
    modules,
    selectedModule,
    selectedCategory,
    selectedComponent,
    setSelectedCategory,
    setSelectedComponent,
    toggleFavorite,
    startModule,
    handleBack
  };
};
