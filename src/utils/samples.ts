export const sampleJsonA = {
  name: 'beigang',
  age: 30,
  email: 'tk@beigang.xyz',
  address: {
    street: '123 Main St',
    city: 'New York',
    country: 'China',
  },
  hobbies: ['reading', 'swimming'],
};

export const sampleJsonB = {
  name: 'xiaogang',
  age: 31,
  email: 'xiaogang@beigang.xyz',
  phone: '+1234567890',
  address: {
    street: '456 Oak Ave',
    city: 'New York',
    country: 'USA',
    zipCode: '10001',
  },
  hobbies: ['reading', 'cycling', 'photography'],
};

export const sampleJsonAComplex = {
  users: [
    {
      id: 1,
      name: 'Alice',
      email: 'alice@example.com',
      role: 'admin',
    },
    {
      id: 2,
      name: 'Bob',
      email: 'bob@example.com',
      role: 'user',
    },
  ],
  settings: {
    theme: 'light',
    notifications: true,
    language: 'en',
  },
  version: '1.0.0',
};

export const sampleJsonBComplex = {
  users: [
    {
      id: 1,
      name: 'Alice',
      email: 'alice.smith@example.com',
      role: 'superadmin',
    },
    {
      id: 2,
      name: 'Bob',
      email: 'bob@example.com',
      role: 'user',
    },
    {
      id: 3,
      name: 'Charlie',
      email: 'charlie@example.com',
      role: 'user',
    },
  ],
  settings: {
    theme: 'dark',
    notifications: true,
    language: 'en',
    autoSave: true,
  },
  version: '1.1.0',
  featureFlags: {
    betaFeatures: true,
  },
};
