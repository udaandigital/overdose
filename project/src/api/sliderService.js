import { API_CONFIG } from '../config.js';

export const sliderService = {
  async getSliderImages() {
    const res = await fetch(`${API_CONFIG.BASE_URL}/api/slider-images`);
    return res.json();
  },

  async uploadSliderImage(formData) {
    const res = await fetch(`${API_CONFIG.BASE_URL}/api/slider-images`, {
      method: "POST",
      body: formData
    });
    return res.json();
  },

  async deleteSliderImage(id) {
    const res = await fetch(`${API_CONFIG.BASE_URL}/api/slider-images/${id}`, {
      method: "DELETE",
    });
    return res.json();
  }
};
