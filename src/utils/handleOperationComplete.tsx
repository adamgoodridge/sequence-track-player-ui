
  // Custom loading handler that decrements counter
  const handleOperationComplete = (setter: React.Dispatch<React.SetStateAction<number>>, 
    setLoading: React.Dispatch<React.SetStateAction<boolean>>) => {
    setter(prev => {
      const newCount = prev - 1;
      if (newCount === 0) {
        setLoading(false);
      }
      return newCount;
    });
  };
export default handleOperationComplete;