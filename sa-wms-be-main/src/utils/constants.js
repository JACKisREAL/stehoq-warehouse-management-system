// Categories (sama untuk Asset dan Storage Bin)
export const CATEGORIES = {
    SMALL_ASSET: 'Small Asset',
    MEDIUM_ASSET: 'Medium Asset',
    LARGE_ASSET: 'Large Asset'
};

export const VALID_CATEGORIES = Object.values(CATEGORIES);

// Alias untuk backward compatibility
export const ASSET_CATEGORIES = CATEGORIES;
export const VALID_ASSET_CATEGORIES = VALID_CATEGORIES;

export const STORAGE_BIN_CATEGORIES = CATEGORIES;
export const VALID_STORAGE_BIN_CATEGORIES = VALID_CATEGORIES;
