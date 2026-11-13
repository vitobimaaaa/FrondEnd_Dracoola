import { useEffect } from 'react';
import MainLayout from '@/layouts/MainLayout';
import ArticleHero from '@/components/Blog/ArticleHero';
import ArticlePopuler from '@/components/Blog/ArticlePopuler';
import ArticleTerbaru from '@/components/Blog/ArticleTerbaru';
import '@/styles/Blog.css';

export default function Blog() {
    useEffect(() => {
        document.title = 'Artikel & Tutorial - Dracoola Multimedia';
    }, []);

    return (
        <MainLayout>
            <div className="main-content-bg">
                <ArticleHero />
                <ArticlePopuler />
                <ArticleTerbaru />
            </div>
        </MainLayout>
    );
}