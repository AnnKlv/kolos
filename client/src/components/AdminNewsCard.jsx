import * as Api from '../api/index'
import AdminCard from './AdminCard'

export default function AdminNewsCard({ el, get }) {
    const newsApi = {
        update: (id, data) => Api.news.put(id, data),
        delete: (id) => Api.news.delet(id)
    }

    const newsFields = [
        { name: 'name', label: 'Название', placeholder: 'Заголовок' },
        { name: 'description', label: 'Описание', placeholder: 'Описание' },
        { name: 'date', label: 'Дата', type: 'date' },
        { name: 'img', label: 'Изображение', type: 'file', accept: 'image/*' }
    ]

    const renderContent = (item) => (
        <>
            <p>{item.name}</p>
            <p>{item.description}</p>
            <p>{new Date(item.date).toLocaleDateString('ru-RU')}</p>
        </>
    )

    return (
        <AdminCard
            el={el}
            get={get}
            fields={newsFields}
            api={newsApi}
            id={el.id_news}
            renderContent={renderContent}
            envImgUrl={import.meta.env.VITE_IMG_URL}
        />
    )
}