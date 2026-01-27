import mongoose, { Types } from "mongoose"


const UserSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  password: { type: String, required: true }
})

export const userModel = mongoose.model('User', UserSchema)

const contentType = ['notes','url','docs']
const ContentSchema = new mongoose.Schema({
  link: { type: String },
  title: { type: String, required: true },
  type: { type: String, enum: contentType },
  tags:[ { type: Types.ObjectId,  ref: 'Tag' }],
  userId: { type: Types.ObjectId, ref: 'User', required: true },
  text: { type: String}
})
export const contentModel = mongoose.model('Content', ContentSchema)

const tagSchema = new mongoose.Schema({

  title: { type: String, required: true, }

})
export const Tagmodel = mongoose.model('Tag', tagSchema);


const linkSchema = new mongoose.Schema({
  hash: { type: String, required: true },
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
});

export const LinkModel = mongoose.model('Link', linkSchema);

