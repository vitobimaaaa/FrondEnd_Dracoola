import { useEffect } from "react";
import MainLayout from '@/layout/MainLayout';
import ArticleHero from '@component/Blog/ArticleHero';
import ArticlePopuler from '@componrnt/Blog/ArticlePopuler';
import ArticleTerbaru from '@component/Blog/ArticleTerbaru';
import '@style/Blog.css';

export default function Blog(){
    useEffect(() => {
        document.title = 'Artikel & Tutorial - Dracoola Multimedia';},
         []);

        return (
            <MainLayout>
            <div className="main-content-bg">
                <ArticleHero/>
                <ArticlePopuler/>
                <ArticleTerbaru/>
            </div>
            </MainLayout>
        );
}