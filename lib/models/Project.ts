import { Schema, model, models, type Model } from "mongoose";
import type { Project } from "@/lib/projects";

/** A project as stored: the public content plus dashboard-only fields. */
export type ProjectDoc = Project & {
  /** Hidden projects stay in the dashboard but never reach the public site. */
  visible: boolean;
  /** Ascending sort position on the homepage. */
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
};

const pair = (a: string, b: string) =>
  new Schema(
    { [a]: { type: String, default: "" }, [b]: { type: String, default: "" } },
    { _id: false }
  );

const ProjectSchema = new Schema<ProjectDoc>(
  {
    slug: { type: String, required: true, unique: true, index: true },
    title: { type: String, required: true },
    category: { type: String, default: "" },
    role: { type: String, default: "" },
    type: { type: String, default: "" },
    demo: { type: Boolean, default: false },
    tagline: { type: String, default: "" },
    gallery: { type: [pair("src", "caption")], default: [] },
    overview: { type: String, default: "" },
    businessProblem: { type: String, default: "" },
    metrics: { type: [pair("value", "label")], default: [] },
    protects: { type: [pair("title", "body")], default: [] },
    testimonial: {
      type: new Schema(
        {
          quote: String,
          name: String,
          role: String,
          company: String,
          avatar: String,
        },
        { _id: false }
      ),
      default: undefined,
    },
    sections: { type: [pair("heading", "body")], default: [] },
    tech: { type: [String], default: [] },
    liveLink: { type: String, default: "" },
    liveLabel: { type: String, default: "" },
    codeLink: { type: String, default: "" },
    // Arabic copy (same shape as the English fields). Edited in code for now.
    ar: { type: Schema.Types.Mixed, default: undefined },
    visible: { type: Boolean, default: true, index: true },
    order: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

const ProjectModel: Model<ProjectDoc> =
  (models.Project as Model<ProjectDoc>) ||
  model<ProjectDoc>("Project", ProjectSchema);

export default ProjectModel;
