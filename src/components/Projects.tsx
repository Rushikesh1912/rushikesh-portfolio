import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Github, ExternalLink, Star, GitFork, Sparkles } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import ProjectDetailModal, { type FeaturedProject } from "@/components/ProjectDetailModal";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  topics: string[];
}

const featuredProjects: FeaturedProject[] = [
  {
    title: "MetIQ — LLM Enterprise Document Search",
    description: "Enterprise-grade RAG system with Flask, Elasticsearch, and WebSocket for real-time LLM-powered document search and intelligent Q&A across large document collections.",
    tech: ["Python", "Flask", "Elasticsearch", "RAG", "WebSocket", "LLM"],
    github: "https://github.com/Rushikesh1912",
    highlights: [
      "Reduced query response latency by 20% through optimized Elasticsearch configurations and caching",
      "Improved retrieval speed by 25% using hybrid BM25 + semantic embedding search",
      "Handles 1,000+ concurrent queries with robust architecture",
      "Built corruption detection system to validate and clean ingested documents",
      "Implemented real-time WebSocket streaming for instant query responses",
    ],
    architecture: "Modular Flask backend serving a REST + WebSocket API. Elasticsearch handles document indexing with custom analyzers and hybrid BM25/embedding retrieval. A RAG pipeline chunks documents, generates embeddings, and retrieves relevant context before prompting the LLM. Caching layer for frequently accessed queries.",
    role: "Sole developer — designed the retrieval pipeline, built the modular Flask API, integrated Elasticsearch with hybrid search, implemented corruption detection, caching, and the WebSocket streaming layer.",
    impact: "Demonstrated enterprise-ready document intelligence capable of replacing manual search across large knowledge bases, with measurable latency and speed improvements.",
  },
  {
    title: "Disease Detection via X-ray Analysis",
    description: "Custom CNN-based system achieving 94% accuracy in detecting COVID-19 and Pneumonia from chest X-rays using a from-scratch convolutional neural network with Grad-CAM visualization.",
    tech: ["TensorFlow", "Keras", "Custom CNN", "Grad-CAM", "Python"],
    github: "https://github.com/Rushikesh1912",
    highlights: [
      "94% detection accuracy across COVID-19, Pneumonia, and Normal classes using a custom-built CNN",
      "Grad-CAM heatmaps for explainable AI — visualizes model attention regions on X-rays",
      "Trained on 15,000+ labeled chest X-ray images with data augmentation for class balance",
      "Inference throughput of 500+ images per minute with 20% reduced inference time via optimization",
    ],
    architecture: "Image preprocessing & augmentation pipeline → Custom CNN architecture (built from scratch, no pretrained weights) with convolutional, pooling, and dense layers → Grad-CAM visualization layer for interpretability. Trained on 15,000+ labeled chest X-ray images.",
    role: "End-to-end development — data preprocessing, custom CNN architecture design from scratch, training loop optimization, inference speed tuning, and Grad-CAM integration for interpretability.",
    impact: "Provides an assistive diagnostic tool for radiologists, processing 500+ images/minute and reducing initial screening time with explainable AI outputs.",
  },
  {
    title: "RoadVision AI — Pothole Detection",
    description: "Real-time pothole detection system using YOLOv8 with Streamlit interface and CUDA acceleration for live video and webcam analysis and road safety monitoring.",
    tech: ["YOLOv8", "Streamlit", "CUDA", "Computer Vision", "Python"],
    github: "https://github.com/Rushikesh1912",
    highlights: [
      "Achieved ~81% mAP@50 on pothole detection with fine-tuned YOLOv8",
      "Evaluation metrics: Precision, Recall, mAP@50, and mAP@50-95",
      "Cosine LR scheduling and early stopping for optimal training convergence",
      "Supports real-time webcam inference alongside image and video upload",
      "Interactive Streamlit dashboard for live analysis with bounding box annotations and confidence scores",
    ],
    architecture: "YOLOv8 object detection model fine-tuned on annotated road damage dataset with cosine LR scheduling and early stopping → CUDA-accelerated inference engine → Streamlit frontend supporting image upload, video upload, and live webcam feed with annotated output visualization.",
    role: "Full-stack ML developer — dataset curation and annotation, YOLOv8 fine-tuning with advanced scheduling, CUDA optimization, webcam inference integration, and Streamlit UI development.",
    impact: "Enables municipal authorities to automate road condition assessment using real-time AI detection with ~81% mAP@50 accuracy, prioritizing repairs based on severity.",
  },
  {
    title: "Credit Risk Analytics & Prediction",
    description: "Advanced credit risk prediction using stacked ensemble methods (LightGBM, XGBoost, CatBoost) achieving 94% accuracy on 20,000 records with SMOTE-based class balancing.",
    tech: ["LightGBM", "XGBoost", "CatBoost", "SMOTE", "Python"],
    github: "https://github.com/Rushikesh1912",
    highlights: [
      "94% prediction accuracy with stacked ensemble outperforming single models by 8%",
      "Trained and evaluated on 20,000 financial records with 50+ engineered features",
      "SMOTE oversampling improved precision-recall AUC by 15% on minority class",
      "Reduced computation time by 20% through feature selection and pipeline optimization",
    ],
    architecture: "Feature engineering pipeline (50+ features from raw financial data) → SMOTE oversampling for class imbalance → Individual model training (LightGBM, XGBoost, CatBoost) → Stacking ensemble with logistic regression meta-learner.",
    role: "Data scientist — feature engineering, model selection and stacking, SMOTE integration, hyperparameter tuning, and pipeline optimization for 20% computation reduction.",
    impact: "Delivers transparent, high-accuracy credit scoring that outperforms single models by 8%, enabling faster and more reliable loan default risk assessment.",
  },
];

const fetchRepos = async (): Promise<Repo[]> => {
  const res = await fetch("https://api.github.com/users/Rushikesh1912/repos?sort=updated&per_page=100");
  if (!res.ok) throw new Error("Failed to fetch repos");
  return res.json();
};

const FeaturedCard = ({ project, index, onClick }: { project: FeaturedProject; index: number; onClick: () => void }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={onClick}
      className="glass rounded-xl p-6 gradient-border group hover:bg-card/60 transition-all duration-300 relative overflow-hidden cursor-pointer active:scale-[0.98]"
    >
      <div className="absolute top-3 right-3">
        <span className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold bg-gradient-to-r from-primary to-secondary text-primary-foreground">
          <Sparkles className="w-3 h-3" /> Featured
        </span>
      </div>
      <h3 className="text-lg font-bold font-display text-foreground group-hover:text-primary transition-colors mb-3 pr-20">
        {project.title}
      </h3>
      <p className="text-muted-foreground text-sm mb-4 line-clamp-3">{project.description}</p>
      <div className="flex flex-wrap gap-1.5 mb-5">
        {project.tech.map((t) => (
          <span key={t} className="px-2.5 py-1 rounded-full text-xs font-medium bg-primary/10 text-primary border border-primary/20">
            {t}
          </span>
        ))}
      </div>
      <div className="flex items-center gap-3">
        <a href={project.github} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}>
          <Button size="sm" variant="outline" className="gap-2 text-xs">
            <Github className="w-3.5 h-3.5" /> View Code
          </Button>
        </a>
        <span className="text-xs text-muted-foreground group-hover:text-primary transition-colors">Click for details →</span>
      </div>
    </motion.div>
  );
};

const ProjectCard = ({ repo, index }: { repo: Repo; index: number }) => {
  const { ref, isVisible } = useScrollReveal(0.1);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.05 }}
      className="glass rounded-xl p-5 gradient-border group hover:bg-card/60 transition-all duration-300"
    >
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-sm font-bold font-display text-foreground group-hover:text-primary transition-colors">
          {repo.name.replace(/-/g, " ").replace(/_/g, " ")}
        </h3>
        <div className="flex items-center gap-2 text-muted-foreground text-xs">
          {repo.stargazers_count > 0 && (
            <span className="flex items-center gap-1"><Star className="w-3 h-3" />{repo.stargazers_count}</span>
          )}
          {repo.forks_count > 0 && (
            <span className="flex items-center gap-1"><GitFork className="w-3 h-3" />{repo.forks_count}</span>
          )}
        </div>
      </div>
      <p className="text-muted-foreground text-xs mb-3 line-clamp-2">
        {repo.description || "An AI/ML project by Rushikesh Kadam."}
      </p>
      <div className="flex flex-wrap gap-1.5 mb-4">
        {repo.language && (
          <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-primary/10 text-primary border border-primary/20">
            {repo.language}
          </span>
        )}
        {repo.topics?.slice(0, 2).map((t) => (
          <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted text-muted-foreground">
            {t}
          </span>
        ))}
      </div>
      <div className="flex gap-2">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
          <Button size="sm" variant="outline" className="gap-1.5 text-[10px] h-7 px-2.5">
            <Github className="w-3 h-3" /> Code
          </Button>
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
            <Button size="sm" className="gap-1.5 text-[10px] h-7 px-2.5 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
              <ExternalLink className="w-3 h-3" /> Demo
            </Button>
          </a>
        )}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const { ref, isVisible } = useScrollReveal();
  const [showAll, setShowAll] = useState(false);
  const [selectedProject, setSelectedProject] = useState<FeaturedProject | null>(null);
  const { data: repos, isLoading } = useQuery({
    queryKey: ["github-repos"],
    queryFn: fetchRepos,
    staleTime: 1000 * 60 * 10,
  });

  const displayRepos = showAll ? repos : repos?.slice(0, 12);

  return (
    <section id="projects" className="py-24 px-4">
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-primary font-display text-sm tracking-[0.3em] uppercase mb-3">Portfolio</p>
          <h2 className="text-3xl md:text-5xl font-bold font-display">
            Featured <span className="gradient-text">Projects</span>
          </h2>
        </motion.div>

        {/* Featured Projects */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {featuredProjects.map((project, i) => (
            <FeaturedCard key={i} project={project} index={i} onClick={() => setSelectedProject(project)} />
          ))}
        </div>

        {/* Project Detail Modal */}
        <ProjectDetailModal
          project={selectedProject}
          open={!!selectedProject}
          onOpenChange={(open) => !open && setSelectedProject(null)}
        />

        {/* All GitHub Repos */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center mb-8"
        >
          <h3 className="text-xl font-bold font-display text-foreground">
            All <span className="gradient-text">28+ Repositories</span>
          </h3>
        </motion.div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="glass rounded-xl p-5 animate-pulse">
                <div className="h-4 bg-muted rounded w-3/4 mb-3" />
                <div className="h-3 bg-muted rounded w-full mb-2" />
                <div className="h-3 bg-muted rounded w-2/3" />
              </div>
            ))}
          </div>
        ) : (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayRepos?.map((repo, i) => (
                <ProjectCard key={repo.id} repo={repo} index={i} />
              ))}
            </div>
            {repos && repos.length > 12 && !showAll && (
              <div className="text-center mt-8">
                <Button
                  variant="outline"
                  onClick={() => setShowAll(true)}
                  className="font-display gap-2"
                >
                  Show All {repos.length} Repositories
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default Projects;
