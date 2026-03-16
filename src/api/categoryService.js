import API from './axiosConfig';

/**
 * GET: Fetch all categories from the backend
 */
export const getAllCategories = async () => {
    try {
        const response = await API.get('/categories');
        return response.data;
    } catch (error) {
        console.error("Error fetching categories:", error);
        throw error;
    }
};

/**
 * POST: Create a new category
 * @param {Object} categoryData - Should be { name: "Category Name" }
 */
export const createCategory = async (categoryData) => {
    try {
        // We pass the whole object so it matches @RequestBody in Spring Boot
        const response = await API.post('/categories', categoryData);
        return response.data;
    } catch (error) {
        console.error("Error creating category:", error);
        throw error;
    }
};

/**
 * DELETE: Remove a category by ID
 */
export const deleteCategory = async (id) => {
    try {
        const response = await API.delete(`/categories/${id}`);
        return response.data;
    } catch (error) {
        console.error("Error deleting category:", error);
        throw error;
    }
};