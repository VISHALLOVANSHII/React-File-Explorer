export const validateName = (name, currentSiblings = []) => {
  if (!name || name.trim() === "") {
    return "File name cannot be empty";
  }
  if (/[\\/:*?\"<>|]/.test(name)) {
    return "Wrong Characters used in identifier";
  }
  const isDuplicate = currentSiblings.some(
    sib => sib.name.toLowerCase() === name.trim().toLowerCase()
  );
  if (isDuplicate) {
    return "Folder or file already exists";
  }
  return null;
};
