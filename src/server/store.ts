import { MongoClient, type Db } from 'mongodb';
import type {
  AcademicMilestone,
  BlogPost,
  ContactInquiry,
  GalleryItem,
  ProjectItem,
} from '../types/portfolio.ts';
import {
  ACADEMIC_JOURNEY,
  BLOG_POSTS,
  GALLERY_ITEMS,
  PROJECTS,
} from '../data/portfolioData.ts';
import { sortAcademicJourney } from '../utils/portfolio.ts';

interface AdminCredentialRecord {
  key: 'admin_credential';
  salt: string;
  hashHex: string;
  claimedAt: string;
}

class PortfolioStore {
  private client: MongoClient | null = null;
  private db: Db | null = null;
  private initPromise: Promise<void> | null = null;
  private dbConnected = false;

  // In-memory fallback state when MONGO_URI is unset or unreachable
  private memoryProjects: ProjectItem[] = structuredClone(PROJECTS);
  private memoryGallery: GalleryItem[] = structuredClone(GALLERY_ITEMS);
  private memoryBlog: BlogPost[] = structuredClone(BLOG_POSTS);
  private memoryAcademics: AcademicMilestone[] = structuredClone(ACADEMIC_JOURNEY);
  private memoryInquiries: ContactInquiry[] = [];
  private memoryCredential: AdminCredentialRecord | null = null;

  async init(): Promise<void> {
    if (this.initPromise) return this.initPromise;
    this.initPromise = this.connectMongo();
    return this.initPromise;
  }

  private async connectMongo(): Promise<void> {
    const uri = process.env.MONGO_URI?.trim();
    if (!uri) {
      this.dbConnected = false;
      return;
    }

    try {
      const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 4500,
        connectTimeoutMS: 4500,
        socketTimeoutMS: 10000,
      });
      await client.connect();
      const db = client.db();
      await db.command({ ping: 1 });
      this.client = client;
      this.db = db;
      this.dbConnected = true;
      await this.seedIfEmpty(db);
    } catch (err) {
      console.warn(
        '[PortfolioStore] MongoDB unavailable; using in-memory store:',
        err instanceof Error ? err.message : 'connection failed',
      );
      this.dbConnected = false;
      this.db = null;
      if (this.client) {
        await this.client.close().catch(() => {});
        this.client = null;
      }
    }
  }

  private async seedIfEmpty(db: Db): Promise<void> {
    const projectsCol = db.collection<ProjectItem>('projects');
    if ((await projectsCol.countDocuments()) === 0) {
      await projectsCol.insertMany(structuredClone(PROJECTS));
    }

    const galleryCol = db.collection<GalleryItem>('gallery');
    if ((await galleryCol.countDocuments()) === 0) {
      await galleryCol.insertMany(structuredClone(GALLERY_ITEMS));
    }

    const blogCol = db.collection<BlogPost>('blog_posts');
    if ((await blogCol.countDocuments()) === 0) {
      await blogCol.insertMany(structuredClone(BLOG_POSTS));
    }

    const academicsCol = db.collection<AcademicMilestone>('academics');
    if ((await academicsCol.countDocuments()) === 0) {
      await academicsCol.insertMany(structuredClone(ACADEMIC_JOURNEY));
    } else {
      const bcaSeed = ACADEMIC_JOURNEY.find((a) => a.id === 'acad-bca');
      if (bcaSeed) {
        await academicsCol.updateOne(
          { id: 'acad-bca', institution: 'Maharshi Dayanand University' },
          {
            $set: {
              institution: bcaSeed.institution,
              period: bcaSeed.period,
              scoreOrFocus: bcaSeed.scoreOrFocus,
            },
          },
        );
      }
      const mcaSeed = ACADEMIC_JOURNEY.find((a) => a.id === 'acad-mca');
      if (mcaSeed) {
        await academicsCol.updateOne(
          { id: 'acad-mca', institution: 'Guru Gobind Singh Indraprastha University' },
          {
            $set: {
              institution: mcaSeed.institution,
              period: mcaSeed.period,
              scoreOrFocus: mcaSeed.scoreOrFocus,
            },
          },
        );
      }
    }
  }

  getStatus(): { dbMode: 'mongodb' | 'memory'; dbConnected: boolean } {
    return {
      dbMode: this.dbConnected ? 'mongodb' : 'memory',
      dbConnected: this.dbConnected,
    };
  }

  // Credential storage (Admin passcode claim)
  async getAdminCredential(): Promise<AdminCredentialRecord | null> {
    await this.init();
    if (this.db) {
      const doc = await this.db
        .collection<AdminCredentialRecord>('admin_settings')
        .findOne({ key: 'admin_credential' }, { projection: { _id: 0 } });
      return doc ?? null;
    }
    return this.memoryCredential;
  }

  async claimAdminCredentialIfUnset(record: AdminCredentialRecord): Promise<boolean> {
    await this.init();
    if (this.db) {
      const col = this.db.collection<AdminCredentialRecord>('admin_settings');
      const existing = await col.findOne({ key: 'admin_credential' });
      if (existing) return false;
      await col.insertOne({ ...record });
      return true;
    }
    if (this.memoryCredential) return false;
    this.memoryCredential = { ...record };
    return true;
  }

  // Projects
  async listProjects(): Promise<ProjectItem[]> {
    await this.init();
    if (this.db) {
      const docs = await this.db
        .collection<ProjectItem>('projects')
        .find({}, { projection: { _id: 0 } })
        .sort({ number: 1 })
        .toArray();
      return docs;
    }
    return [...this.memoryProjects];
  }

  async createProject(item: ProjectItem): Promise<ProjectItem> {
    await this.init();
    if (this.db) {
      await this.db.collection<ProjectItem>('projects').insertOne({ ...item });
      return item;
    }
    this.memoryProjects.push(item);
    return item;
  }

  async deleteProject(id: string): Promise<boolean> {
    await this.init();
    if (this.db) {
      const res = await this.db.collection<ProjectItem>('projects').deleteOne({ id });
      return res.deletedCount > 0;
    }
    const before = this.memoryProjects.length;
    this.memoryProjects = this.memoryProjects.filter((p) => p.id !== id);
    return this.memoryProjects.length < before;
  }

  // Gallery
  async listGallery(): Promise<GalleryItem[]> {
    await this.init();
    if (this.db) {
      return this.db
        .collection<GalleryItem>('gallery')
        .find({}, { projection: { _id: 0 } })
        .toArray();
    }
    return [...this.memoryGallery];
  }

  async createGalleryItem(item: GalleryItem): Promise<GalleryItem> {
    await this.init();
    if (this.db) {
      await this.db.collection<GalleryItem>('gallery').insertOne({ ...item });
      return item;
    }
    this.memoryGallery.unshift(item);
    return item;
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    await this.init();
    if (this.db) {
      const res = await this.db.collection<GalleryItem>('gallery').deleteOne({ id });
      return res.deletedCount > 0;
    }
    const before = this.memoryGallery.length;
    this.memoryGallery = this.memoryGallery.filter((g) => g.id !== id);
    return this.memoryGallery.length < before;
  }

  // Blog Posts
  async listBlogPosts(): Promise<BlogPost[]> {
    await this.init();
    if (this.db) {
      return this.db
        .collection<BlogPost>('blog_posts')
        .find({}, { projection: { _id: 0 } })
        .toArray();
    }
    return [...this.memoryBlog];
  }

  async createBlogPost(post: BlogPost): Promise<BlogPost> {
    await this.init();
    if (this.db) {
      await this.db.collection<BlogPost>('blog_posts').insertOne({ ...post });
      return post;
    }
    this.memoryBlog.unshift(post);
    return post;
  }

  async deleteBlogPost(id: string): Promise<boolean> {
    await this.init();
    if (this.db) {
      const res = await this.db.collection<BlogPost>('blog_posts').deleteOne({ id });
      return res.deletedCount > 0;
    }
    const before = this.memoryBlog.length;
    this.memoryBlog = this.memoryBlog.filter((b) => b.id !== id);
    return this.memoryBlog.length < before;
  }

  // Academic Journey (10th, 12th, BCA, MCA)
  async listAcademics(): Promise<AcademicMilestone[]> {
    await this.init();
    if (this.db) {
      const docs = await this.db
        .collection<AcademicMilestone>('academics')
        .find({}, { projection: { _id: 0 } })
        .sort({ order: 1 })
        .toArray();
      return sortAcademicJourney(docs);
    }
    return sortAcademicJourney(this.memoryAcademics);
  }

  async createAcademic(item: AcademicMilestone): Promise<AcademicMilestone> {
    await this.init();
    if (this.db) {
      await this.db.collection<AcademicMilestone>('academics').insertOne({ ...item });
      return item;
    }
    this.memoryAcademics.push(item);
    return item;
  }

  async updateAcademic(
    id: string,
    patch: Omit<AcademicMilestone, 'id'>,
  ): Promise<AcademicMilestone | null> {
    await this.init();
    if (this.db) {
      const updated = await this.db
        .collection<AcademicMilestone>('academics')
        .findOneAndUpdate(
          { id },
          {
            $set: {
              stage: patch.stage,
              degree: patch.degree,
              institution: patch.institution,
              period: patch.period,
              scoreOrFocus: patch.scoreOrFocus,
              description: patch.description,
              order: patch.order,
            },
          },
          { returnDocument: 'after', projection: { _id: 0 } },
        );
      return updated ?? null;
    }
    const idx = this.memoryAcademics.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    const updatedItem: AcademicMilestone = { id, ...patch };
    this.memoryAcademics[idx] = updatedItem;
    return updatedItem;
  }

  async deleteAcademic(id: string): Promise<boolean> {
    await this.init();
    if (this.db) {
      const res = await this.db.collection<AcademicMilestone>('academics').deleteOne({ id });
      return res.deletedCount > 0;
    }
    const before = this.memoryAcademics.length;
    this.memoryAcademics = this.memoryAcademics.filter((a) => a.id !== id);
    return this.memoryAcademics.length < before;
  }

  // Contact Inquiries
  async listInquiries(): Promise<ContactInquiry[]> {
    await this.init();
    if (this.db) {
      return this.db
        .collection<ContactInquiry>('inquiries')
        .find({}, { projection: { _id: 0 } })
        .sort({ createdAt: -1 })
        .toArray();
    }
    return [...this.memoryInquiries].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  async createInquiry(inquiry: ContactInquiry): Promise<ContactInquiry> {
    await this.init();
    if (this.db) {
      await this.db.collection<ContactInquiry>('inquiries').insertOne({ ...inquiry });
      return inquiry;
    }
    this.memoryInquiries.unshift(inquiry);
    return inquiry;
  }

  async updateInquiryStatus(
    id: string,
    status: ContactInquiry['status'],
  ): Promise<ContactInquiry | null> {
    await this.init();
    if (this.db) {
      const updated = await this.db
        .collection<ContactInquiry>('inquiries')
        .findOneAndUpdate(
          { id },
          { $set: { status } },
          { returnDocument: 'after', projection: { _id: 0 } },
        );
      return updated ?? null;
    }
    const item = this.memoryInquiries.find((i) => i.id === id);
    if (!item) return null;
    item.status = status;
    return item;
  }

  async deleteInquiry(id: string): Promise<boolean> {
    await this.init();
    if (this.db) {
      const res = await this.db.collection<ContactInquiry>('inquiries').deleteOne({ id });
      return res.deletedCount > 0;
    }
    const before = this.memoryInquiries.length;
    this.memoryInquiries = this.memoryInquiries.filter((i) => i.id !== id);
    return this.memoryInquiries.length < before;
  }
}

export const portfolioStore = new PortfolioStore();
