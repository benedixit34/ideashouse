// import { combineReducers } from "redux";
// import { configureStore } from "@reduxjs/toolkit";
// import { persistReducer, persistStore } from "redux-persist";
// import storage from "redux-persist/lib/storage";
// import { BrandReducer } from "./features/brands/brandSlices";
// import { ServiceReducer } from "./features/services/servicesSlice";
// import { ProjectReducer } from "./features/projects/projectSlice";
// import { CaseStudyReducer } from "./features/casestudy/caseStudySlice";
// import { locationReducer } from "./features/locations/locationSlice";
// import { BlogReducer } from "./features/blogs/blogSlice";
// import { AwardReducer } from "./features/awards/awardSlice";
// import { careerReducer } from "./features/careers/careerSlice";

// export const makeStore = () => {
//   const persistConfig = {
//     key: "root",
//     storage,

//   };

//   const persistedReducer = persistReducer(persistConfig, combineReducers({
//     brands: BrandReducer,
//     services: ServiceReducer,
//     projects: ProjectReducer,
//     casestudy: CaseStudyReducer,
//     location: locationReducer,
//     blogs: BlogReducer,
//     award: AwardReducer,
//     career: careerReducer,
//   }));

//   const store = configureStore({
//     reducer: persistedReducer,
//     middleware: (getDefaultMiddleware) =>
//       getDefaultMiddleware({
//         serializableCheck: false,
//       }),
//   });

//   const persistor = persistStore(store);

//   return { store, persistor };
// };

// export type AppStore = ReturnType<typeof makeStore>;
// export type RootState = ReturnType<AppStore["store"]["getState"]>;
// export type AppDispatch = AppStore["store"]["dispatch"];

import { configureStore } from '@reduxjs/toolkit'
import { BrandReducer } from './features/brands/brandSlices'
import { ServiceReducer } from './features/services/servicesSlice'
import { ProjectReducer } from './features/projects/projectSlice'
import { CaseStudyReducer } from './features/casestudy/caseStudySlice'
import { locationReducer } from './features/locations/locationSlice'
import { BlogReducer } from './features/blogs/blogSlice'
import { AwardReducer } from './features/awards/awardSlice'
import { careerReducer } from './features/careers/careerSlice'

export const makeStore = () => {
	return configureStore({
		reducer: {
			brands: BrandReducer,
			services: ServiceReducer,
			projects: ProjectReducer,
			casestudy: CaseStudyReducer,
			location: locationReducer,
			blogs: BlogReducer,
			award: AwardReducer,
			career: careerReducer,
		},
	})
}

// Infer the type of makeStore
export type AppStore = ReturnType<typeof makeStore>
// Infer the `RootState` and `AppDispatch` types from the store itself
export type RootState = ReturnType<AppStore['getState']>
export type AppDispatch = AppStore['dispatch']
