import { useEffect, useState } from 'react';
import MainLayout from '@/layouts/MainLayout';
import ArticleHero from '@/components/Blog/ArticleHero';
import ArticlePopuler from '@/components/Blog/ArticlePopuler';
import ArticleTerbaru from '@/components/Blog/ArticleTerbaru';
import '@/styles/Blog.css';

export default function Blog() {
    const [search, setSearch] = useState('');
    const [aktif, setAktif] = useState('Semua Artikel');

    useEffect(() => {
        document.title = 'Artikel & Tutorial - Dracoola Multimedia';
    }, []);

    const handleResetFilter = () => {
        setSearch('');
        setAktif('Semua Artikel');
    };

    return (
        <MainLayout>
            <div className="main-content-bg">
                <ArticleHero
                    search={search}
                    onSearchChange={setSearch}
                    aktif={aktif}
                    onKategoriChange={setAktif}
                />
                <ArticlePopuler
                    search={search}
                    aktif={aktif}
                    onViewAll={handleResetFilter}
                />
                <ArticleTerbaru
                    search={search}
                    aktif={aktif}
                    onResetFilter={handleResetFilter}
                />
            </div>
        </MainLayout>
    );
}
