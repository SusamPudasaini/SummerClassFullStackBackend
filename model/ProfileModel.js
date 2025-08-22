const mongoose = require('mongoose');
const { Schema } = mongoose;

const profileSchema = new Schema({    
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', unique: true },
  bio: String,
  profilePicture: String, 
  skills: [
    {
        name: String, 
        level: {type: String,enum: ['Beginner', 'Intermediate', 'Advanced'],default: 'Beginner'}
    }
],
  github: String,
  linkedin: String,
  portfolioUrl: String
});

const profile = mongoose.model('Profile', profileSchema);
module.exports = profile;