import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { toast } from "react-toastify";

// ✅ Create Address
export const createadressbook = createAsyncThunk(
  "adressbook/create",
  async (data, { dispatch }) => {
    console.log(data);
    try {
      const res = await axios.post(
        "http://localhost:5000/api/adress/create",
        data,
        { withCredentials: true }
      );

      if (res.status === 200) {
        toast.success("Address added successfully!", {
          className: "custom-toast",
          bodyClassName: "custom-toast-body",
        });
        // dispatch(getadressbook()); // optional
        return res.data;
      }
    } catch (error) {
      toast.error("Failed to add address!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body",
      });
      throw error;
    }
  }
);

// ✅ Get All Addresses
export const getadressbook = createAsyncThunk("adressbook/get", async () => {
  const res = await axios.get("http://localhost:5000/api/adress/get", {
    withCredentials: true,
  });
  if (res.status === 200) return res.data;
});

// ✅ Get Address by ID
export const getadressbookbyid = createAsyncThunk(
  "adressbook/getById",
  async (id) => {
    const res = await axios.get(
      `http://localhost:5000/api/adress/getById?id=${id}`,
      { withCredentials: true }
    );
    if (res.status === 200) return res.data;
  }
);

// ✅ Update Address
export const updateadressbook = createAsyncThunk(
  "adressbook/update",
  async ({ id, data }, { dispatch }) => {
    try {
      const res = await axios.put(
        `http://localhost:5000/api/adress/update?id=${id}`,
        data,
        { withCredentials: true }
      );

      if (res.status === 200) {
        toast.success("Address updated successfully!", {
          className: "custom-toast",
          bodyClassName: "custom-toast-body",
        });
        // dispatch(getadressbook());
        return res.data;
      }
    } catch (error) {
      toast.error("Failed to update address!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body",
      });
      throw error;
    }
  }
);

// ✅ Delete Address
export const deleteadressbook = createAsyncThunk(
  "adressbook/delete",
  async (id) => {
    const res = await axios.delete(
      `http://localhost:5000/api/adress/delete?id=${id}`,
      { withCredentials: true }
    );
    if (res.status === 200) {
      toast.success("Address deleted successfully!", {
        className: "custom-toast",
        bodyClassName: "custom-toast-body",
      });
      return res.data;
    }
  }
);

// ✅ Toggle Default Address
export const toggleisdefaultadressbook = createAsyncThunk(
  "adressbook/toggleDefault",
  async (id) => {
    const res = await axios.put(
      `http://localhost:5000/api/adress/toggleisDefault?id=${id}`,
      {},
      { withCredentials: true }
    );
    if (res.status === 200) return res.data;
  }
);

// ✅ Slice
const adressbookslice = createSlice({
  name: "adressbook",
  initialState: {
    loading: false,
    isError: null,
    adressbook: [],
    getbyidadressbook: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Get All
      .addCase(getadressbook.pending, (state) => {
        state.loading = true;
        state.isError = null;
      })
      .addCase(getadressbook.fulfilled, (state, action) => {
        state.loading = false;
        state.adressbook = action.payload;
      })
      .addCase(getadressbook.rejected, (state, action) => {
        state.loading = false;
        state.isError = action.error;
      })

      // Get by ID
      .addCase(getadressbookbyid.pending, (state) => {
        state.loading = true;
        state.isError = null;
      })
      .addCase(getadressbookbyid.fulfilled, (state, action) => {
        state.loading = false;
        state.getbyidadressbook = action.payload;
      })
      .addCase(getadressbookbyid.rejected, (state, action) => {
        state.loading = false;
        state.isError = action.error;
      });
  },
});

export default adressbookslice.reducer;
